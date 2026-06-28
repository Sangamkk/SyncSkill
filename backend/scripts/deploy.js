async function main() {

    // Get Contract Factory
    const Certificate = await ethers.getContractFactory("Certificate");

    console.log("Deploying Certificate Contract...");

    // Deploy Contract
    const certificate = await Certificate.deploy();

    // Wait until deployment is completed
    await certificate.waitForDeployment();

    console.log(
        "Certificate Contract Deployed Successfully!"
    );

    console.log(
        "Contract Address:",
        await certificate.getAddress()
    );

}

main()
    .then(() => process.exit(0))
    .catch((error) => {

        console.error(error);

        process.exit(1);

    });