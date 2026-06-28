const contract = require("./config/blockchain");

async function testConnection() {
  try {
    console.log("Connected to contract!");

    console.log(
      "Contract Address:",
      await contract.getAddress()
    );

  } catch (error) {
    console.log(error);
  }
}

testConnection();