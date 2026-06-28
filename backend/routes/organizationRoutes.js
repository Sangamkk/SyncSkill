const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {

    getDashboard,
    getPendingCertificates,
    getCertificateById,
    predictCertificate,
    approveCertificate,
    rejectCertificate,
    getVerifiedCertificates,
    getVerificationHistory

} = require("../controllers/organizationController");


// Dashboard
router.get(
    "/dashboard",
    protect,
    roleMiddleware("Organization"),
    getDashboard
);


// Pending Certificates
router.get(
    "/pending-certificates",
    protect,
    roleMiddleware("Organization"),
    getPendingCertificates
);

// Verified Certificate
router.get(
    "/verified",
    protect,
    roleMiddleware("Organization"),
    getVerifiedCertificates
);


// View Certificate
router.get(
    "/certificate/:id",
    protect,
    roleMiddleware("Organization"),
    getCertificateById
);


// Predict Certificate
router.post(
    "/predict/:id",
    protect,
    roleMiddleware("Organization"),
    predictCertificate
);


// Approve Certificate
router.put(
    "/approve/:id",
    protect,
    roleMiddleware("Organization"),
    approveCertificate
);


// Reject Certificate
router.put(
    "/reject/:id",
    protect,
    roleMiddleware("Organization"),
    rejectCertificate
);

router.get(
    "/history",
    protect,
    roleMiddleware("Organization"),
    getVerificationHistory
);
module.exports = router;