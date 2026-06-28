require("@nomicfoundation/hardhat-toolbox");

module.exports = {

    solidity: "0.8.20",

    networks: {

        ganache: {

            url: "http://127.0.0.1:7545",

            accounts: [

                "0xd7f106f2f674e1bd3cdb7ef967ba73a2dbd5f23fcee194077871b1a51469327c"

            ]

        }

    }

};