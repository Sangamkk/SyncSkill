const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const controller = require("../controllers/companyController");

console.log(controller);
console.log("Auth:", typeof authMiddleware);
console.log("Role:", typeof roleMiddleware);

const {

    searchCertificate,
    verifyBlockchain,
    companyDashboard,
    verifyCertificate

} = require("../controllers/companyController");


// Search Certificate
router.get(

    "/search/:email",

    authMiddleware,

    roleMiddleware("Company"),

    searchCertificate

);

router.post(
    "/verify",
    verifyCertificate
);


// Verify Blockchain
router.get(

    "/verify/:certificateId",

    authMiddleware,

    roleMiddleware("Company"),

    verifyBlockchain

);


// Company Dashboard
router.get(

    "/dashboard",

    authMiddleware,

    roleMiddleware("Company"),

    companyDashboard

);


module.exports = router;