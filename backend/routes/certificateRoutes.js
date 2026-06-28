const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const upload = require("../middleware/uploadMiddleware");


const {
    uploadCertificate,
    createCertificate,
    getCertificates,
    deleteCertificate
} = require("../controllers/certificateController");

console.log({
    uploadCertificate,
    createCertificate,
    getCertificates,
    deleteCertificate
});

// Upload Certificate
router.post(
    "/upload",
    authMiddleware,
    roleMiddleware("Student"),
    upload.single("certificate"),
    uploadCertificate
);


// Create Certificate
router.post(
    "/",
    authMiddleware,
    roleMiddleware("Student"),
    createCertificate
);


// Get Student Certificates
router.get(
    "/",
    authMiddleware,
    roleMiddleware("Student"),
    getCertificates
);


// Delete Certificate
router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("Student"),
    deleteCertificate
);

module.exports = router;