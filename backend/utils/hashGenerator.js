const CryptoJS = require("crypto-js");

const generateHash = (certificate) => {

    const data = JSON.stringify({

        studentId: certificate.studentId,
        title: certificate.title,
        issuer: certificate.issuer,
        aiPrediction: certificate.aiPrediction,
        confidence: certificate.confidence

    });

    return CryptoJS.SHA256(data).toString();

};

module.exports = generateHash;