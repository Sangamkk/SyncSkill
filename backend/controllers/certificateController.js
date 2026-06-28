const Certificate = require("../models/Certificate");

const uploadCertificate = async (req, res) => {

    try {
        console.log("Body:", req.body);
        console.log("File:", req.file);
        console.log("User:", req.user);

        if (!req.file) {
            return res.status(400).json({
                message: "No file uploaded"
            });
        }

        const { title, issuer } = req.body;

        const certificate = await Certificate.create({

            studentId: req.user._id,

            title,

            issuer,

            certificateUrl: req.file.path,

            status: "Pending"

        });

        res.status(201).json({

            message: "Certificate Uploaded Successfully",

            certificate

        });

    } catch (error) {

    console.error("===== UPLOAD ERROR =====");
    console.error(error);
    console.error(error.stack);

    res.status(500).json({
        message: error.message
    });

}

};

const createCertificate = async (req, res) => {

    try {
        console.log("Before Create");

        const certificate = await Certificate.create(req.body);

        res.status(201).json(certificate);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const getCertificates = async (req, res) => {

    try {

        const certificates = await Certificate.find({

            studentId: req.user._id

        });

        res.json(certificates);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const deleteCertificate = async (req, res) => {

    try {

        await Certificate.findByIdAndDelete(req.params.id);

        res.json({
            message: "Certificate Deleted"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {
    uploadCertificate,
    createCertificate,
    getCertificates,
    deleteCertificate
};