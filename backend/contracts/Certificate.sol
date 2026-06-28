// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Certificate {

    struct CertificateData {

        string certificateId;
        string certificateHash;
        uint256 timestamp;
        bool verified;

    }

    mapping(string => CertificateData) private certificates;

    event CertificateStored(
        string certificateId,
        string certificateHash,
        uint256 timestamp
    );

    function storeCertificate(

        string memory _certificateId,
        string memory _certificateHash

    ) public {

        certificates[_certificateId] = CertificateData({

            certificateId: _certificateId,
            certificateHash: _certificateHash,
            timestamp: block.timestamp,
            verified: true

        });

        emit CertificateStored(

            _certificateId,
            _certificateHash,
            block.timestamp

        );

    }

    function verifyCertificate(

        string memory _certificateId,
        string memory _certificateHash

    ) public view returns(bool){

        return

            keccak256(
                abi.encodePacked(
                    certificates[_certificateId].certificateHash
                )
            ) ==

            keccak256(
                abi.encodePacked(_certificateHash)
            );

    }

    function getCertificate(

        string memory _certificateId

    )

    public

    view

    returns(

        string memory,
        string memory,
        uint256,
        bool

    ){

        CertificateData memory cert =
        certificates[_certificateId];

        return(

            cert.certificateId,
            cert.certificateHash,
            cert.timestamp,
            cert.verified

        );

    }

}