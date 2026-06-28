const multer = require("multer");
const path = require("path");

// Storage Configuration

const storage = multer.diskStorage({

    destination: (req, file, cb) => {

        cb(null, "uploads/certificates");

    },

    filename: (req, file, cb) => {

        const uniqueName =
            Date.now() +
            "-" +
            Math.round(Math.random() * 1E9);

        cb(

            null,

            uniqueName +
            path.extname(file.originalname)

        );

    }

});

// File Filter

const fileFilter = (req, file, cb) => {

    const allowedTypes = [

        "image/jpeg",

        "image/png",

        "image/jpg",

        "application/pdf"

    ];

    if (allowedTypes.includes(file.mimetype)) {

        cb(null, true);

    } else {

        cb(

            new Error(

                "Only JPG, PNG and PDF files are allowed."

            ),

            false

        );

    }

};

// Upload

const upload = multer({

    storage,

    fileFilter,

    limits: {

        fileSize: 5 * 1024 * 1024

    }

});

module.exports = upload;