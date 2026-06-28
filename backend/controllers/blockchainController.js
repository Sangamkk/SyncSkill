const crypto = require("crypto");

const Certificate = require("../models/Certificate");

// Store Certificate Hash

const storeCertificateHash = async (req, res) => {

    try {

        const { certificateId } = req.params;

        const certificate = await Certificate.findById(
            certificateId
        );

        if (!certificate) {

            return res.status(404).json({
                message: "Certificate not found"
            });

        }

        const hash = crypto
            .createHash("sha256")
            .update(

                certificate.title +
                certificate.issuer +
                certificate.student.toString() +
                Date.now()

            )
            .digest("hex");

        certificate.blockchainHash = hash;

        await certificate.save();

        res.json({

            message: "Certificate stored successfully",

            blockchainHash: hash

        });

    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};

// Verify Certificate Hash

const verifyCertificateHash = async (req, res) => {

    try {

        const { certificateId } = req.params;

        const certificate = await Certificate.findById(
            certificateId
        );

        if (!certificate) {

            return res.status(404).json({

                message: "Certificate not found"

            });

        }

        if (!certificate.blockchainHash) {

            return res.status(400).json({

                message: "Certificate not stored on blockchain"

            });

        }

        res.json({

            verified: true,

            blockchainHash:
                certificate.blockchainHash

        });

    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};

// Blockchain Dashboard

const blockchainDashboard = async (req, res) => {

    try {

        const totalCertificates =
            await Certificate.countDocuments({

                blockchainHash: {

                    $ne: null

                }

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

module.exports = {

    storeCertificateHash,

    verifyCertificateHash,

    blockchainDashboard

};