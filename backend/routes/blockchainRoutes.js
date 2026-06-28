const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {

    storeCertificateHash,
    verifyCertificateHash,
    blockchainDashboard

} = require("../controllers/blockchainController");


// Store Certificate Hash
router.post(

    "/store/:certificateId",

    authMiddleware,

    roleMiddleware("Organization"),

    storeCertificateHash

);


// Verify Certificate Hash
router.get(

    "/verify/:certificateId",

    authMiddleware,

    roleMiddleware("Organization", "Company"),

    verifyCertificateHash

);


// Blockchain Dashboard
router.get(

    "/dashboard",

    authMiddleware,

    roleMiddleware("Organization"),

    blockchainDashboard

);


module.exports = router;