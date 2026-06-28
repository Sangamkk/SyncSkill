const mongoose = require("mongoose");

const blockchainSchema = new mongoose.Schema(

    {

        certificate: {

            type: mongoose.Schema.Types.ObjectId,

            ref: "Certificate",

            required: true

        },

        student: {

            type: mongoose.Schema.Types.ObjectId,

            ref: "User",

            required: true

        },

        transactionHash: {

            type: String,

            required: true

        },

        blockHash: {

            type: String,

            default: ""

        },

        network: {

            type: String,

            default: "Local"

        },

        status: {

            type: String,

            enum: [

                "Pending",

                "Verified",

                "Failed"

            ],

            default: "Pending"

        },

        timestamp: {

            type: Date,

            default: Date.now

        }

    },

    {

        timestamps: true

    }

);

module.exports = mongoose.model(
    "Blockchain",
    blockchainSchema
);