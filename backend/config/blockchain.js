const { ethers } = require("ethers");
require("dotenv").config();

// Import ABI
const contractJson = require("../abi/Certificate.json");

// Connect to Ganache
const provider = new ethers.JsonRpcProvider(
    process.env.GANACHE_RPC
);

// Wallet using Ganache Private Key
const wallet = new ethers.Wallet(
    process.env.PRIVATE_KEY,
    provider
);

// Smart Contract
const contract = new ethers.Contract(
    process.env.CONTRACT_ADDRESS,
    contractJson.abi,
    wallet
);

module.exports = contract;