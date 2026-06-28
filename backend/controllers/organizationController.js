const { execFile } = require("child_process");
const path = require("path");
const Certificate = require("../models/Certificate");
const contract = require("../config/blockchain");
// Dashboard

const getDashboard = async (req, res) => {

    try {

        const pendingCertificates = await Certificate.countDocuments({
            status: "Pending"
        });

        const verifiedCertificates = await Certificate.countDocuments({
            status: "Verified"
        });

        const rejectedCertificates = await Certificate.countDocuments({
            status: "Rejected"
        });

        res.json({
            pendingCertificates,
            verifiedCertificates,
            rejectedCertificates
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Get Pending Certificates

const getPendingCertificates = async (req, res) => {

    try {

        const certificates = await Certificate.find({
            status: "Pending"
        });

        res.json(certificates);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Get Certificate By Id

const getCertificateById = async (req, res) => {

    try {

        const certificate = await Certificate.findById(req.params.id);

        if (!certificate) {

            return res.status(404).json({
                message: "Certificate Not Found"
            });

        }

        res.json(certificate);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Predict Certificate (Temporary)

const predictCertificate = async (req, res) => {

    try {

        const certificate = await Certificate.findById(req.params.id);

        if (!certificate) {

            return res.status(404).json({
                message: "Certificate Not Found"
            });

        }

        const imagePath = path.join(
            __dirname,
            "..",
            certificate.certificateUrl
        );

        const pythonScript = path.join(
            __dirname,
            "..",
            "..",
            "ml",
            "predict.py"
        );

        execFile(

            "python",

            [pythonScript, imagePath],

            async (error, stdout, stderr) => {

                if (error) {

                    return res.status(500).json({
                        message: stderr || error.message
                    });

                }

                const output = stdout.trim().split("\n");

                certificate.aiPrediction = output[0];
                certificate.confidence = parseFloat(output[1]);
                certificate.predictionDate = new Date();

                await certificate.save();

                res.json(certificate);

            }

        );

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Approve Certificate

const approveCertificate = async (req, res) => {
    console.log("Approve API called");

    try {

        const certificate = await Certificate.findById(req.params.id);
        console.log("Certificate Found:", certificate);

        if (!certificate) {

            return res.status(404).json({
                message: "Certificate Not Found"
            });

        }
        if (
            certificate.aiPrediction === "Not Predicted"
        ) {

            return res.status(400).json({
                message: "Please predict the certificate before approving."
            });

        }
        const generateHash = require("../utils/hashGenerator");

        // Generate SHA256 hash
        const hash = generateHash(certificate);

        console.log("Generated Hash:", hash);

        // Store hash on blockchain
        const tx = await contract.storeCertificate(
            certificate._id.toString(),
            hash
        );
        console.log("Calling Blockchain...");
        console.log("Blockchain Success");
        // Wait until transaction is mined
        await tx.wait();

        const data = await contract.getCertificate(
            certificate._id.toString()
        );

        console.log("Immediately After Store:", data);

        // Save blockchain details in MongoDB
        certificate.blockchainHash = hash;
        certificate.transactionHash = tx.hash;
        certificate.status = "Verified";
        certificate.verifiedBy = req.user._id;
        certificate.verifiedAt = new Date();

        await certificate.save();
        console.log("Saving MongoDB...");
        res.json({
            message: "Certificate Stored Successfully On Blockchain",

            transactionHash: tx.hash,
            certificate
        });
        console.log("MongoDB Saved");

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Reject Certificate

const rejectCertificate = async (req, res) => {

    try {

        const certificate = await Certificate.findById(req.params.id);

        if (!certificate) {

            return res.status(404).json({
                message: "Certificate Not Found"
            });

        }

        certificate.status = "Rejected";
        certificate.verifiedBy = req.user._id;
        certificate.verifiedAt = new Date();

        await certificate.save();

        res.json({
            message: "Certificate Rejected",
            certificate
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

//Verified certificate

const getVerifiedCertificates = async (req, res) => {

    try {

        const certificates = await Certificate.find({
            status: "Verified"
        });

        res.json(certificates);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Verification History

const getVerificationHistory = async (req, res) => {

    try {

        const certificates = await Certificate.find({

            status: {
                $in: ["Verified", "Rejected"]
            }

        });
        console.log(certificates);
        res.json(certificates);

    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};

module.exports = {

    getDashboard,

    getPendingCertificates,

    getCertificateById,

    predictCertificate,

    approveCertificate,

    rejectCertificate,

    getVerifiedCertificates,

    getVerificationHistory

};