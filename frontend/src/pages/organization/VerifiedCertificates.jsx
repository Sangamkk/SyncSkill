import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getVerifiedCertificates } from "../../services/organizationService";
import "../../styles/verifiedCertificates.css";
import Navbar from "../../components/Navbar";

function VerifiedCertificates() {

    const [certificates, setCertificates] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {

        fetchCertificates();

    }, []);

    const fetchCertificates = async () => {

        try {

            const res = await getVerifiedCertificates();

            setCertificates(res);

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="verifiedcert-container">
            <Navbar showMenu={false} />


            <div className="verifiedcert-header">

                <h1>
                    Verified Certificates
                </h1>

                <p>
                    Successfully verified certificates with AI prediction results.
                </p>

            </div>

            <div className="verifiedcert-grid">

                {

                    certificates.length === 0 ?

                        <div className="verifiedcert-empty">

                            No Verified Certificates

                        </div>

                        :

                        certificates.map((certificate) => (

                            <div
                                key={certificate._id}
                                className="verifiedcert-card"
                            >

                                <h2 className="verifiedcert-title">

                                    {certificate.title}

                                </h2>

                                <p className="verifiedcert-text">

                                    <strong>Issuer :</strong>

                                    {certificate.issuer}

                                </p>

                                <p className="verifiedcert-text">

                                    <strong>AI Result :</strong>

                                    {certificate.aiPrediction}

                                </p>

                                <p className="verifiedcert-text">

                                    <strong>Confidence :</strong>

                                    {certificate.confidence}%

                                </p>

                                <p className="verifiedcert-text">

                                    <strong>Status :</strong>

                                    <span className="verifiedcert-status">

                                        {certificate.status}

                                    </span>

                                </p>

                                <button
                                    className="verifiedcert-btn"
                                    onClick={() =>
                                        navigate(
                                            `/organization/certificate/${certificate._id}`
                                        )
                                    }
                                >
                                    View Details
                                </button>

                            </div>

                        ))

                }

            </div>

        </div>

    );

}

export default VerifiedCertificates;