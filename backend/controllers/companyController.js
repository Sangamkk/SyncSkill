const Certificate = require("../models/Certificate");
const User = require("../models/User");
const contract = require("../config/blockchain");
const generateHash = require("../utils/hashGenerator");
// Search Certificate using Student Email

const searchCertificate = async (req, res) => {

    try {

        const { email } = req.params;

        const user = await User.findOne({ email });

        if (!user) {

            return res.status(404).json({
                message: "Student not found"
            });

        }

        const certificates = await Certificate.find({

            studentId: user._id,

            status: "Verified"

        });

        if (certificates.length === 0) {

            return res.status(404).json({
                message: "No verified certificates found"
            });

        }

        res.json({

            studentName: user.name,

            certificates

        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Verify Blockchain (Temporary)

const verifyBlockchain = async (req, res) => {

    try {

        const { certificateId } = req.params;

        const certificate = await Certificate.findById(certificateId);

        if (!certificate) {

            return res.status(404).json({
                message: "Certificate not found"
            });

        }


        // Generate hash again
        const hash = generateHash(certificate);
        console.log("Hash Generated:", hash);
        // Verify from blockchain
        // Read directly from blockchain
        const blockchainData = await contract.getCertificate(
            certificate._id.toString()
        );

        console.log("Blockchain Data:", blockchainData);
        
        const verified = await contract.verifyCertificate(
            certificate._id.toString(),
            hash
        );
        console.log("Verified Result:", verified);

        res.json({

            verified,

            blockchainHash: certificate.blockchainHash,

            certificate

        });

    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};

// Dashboard

const companyDashboard = async (req, res) => {

    try {

        const totalCertificates =
            await Certificate.countDocuments({

                status: "Verified"

            });

        res.json({

            totalCertificates

        });

    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};

const verifyCertificate = async (req, res) => {

    try {

        const { certificateId } = req.body;

        const certificate = await Certificate.findById(certificateId);

        if (!certificate) {

            return res.status(404).json({
                success: false,
                message: "Certificate Not Found"
            });

        }

        // Generate hash again
        const hash = generateHash(certificate);

        // Verify on blockchain
        const verified = await contract.verifyCertificate(
            certificate._id.toString(),
            hash
        );

        res.json({

            success: true,

            certificate,

            blockchainVerified: verified

        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

console.log({
    searchCertificate,
    verifyBlockchain,
    companyDashboard
});

module.exports = {

    searchCertificate,

    verifyBlockchain,

    companyDashboard,

    verifyCertificate

};