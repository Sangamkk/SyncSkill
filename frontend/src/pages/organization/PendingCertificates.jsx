import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getPendingCertificates } from "../../services/organizationService";
import "../../styles/pendingCertificates.css";
import Navbar from "../../components/Navbar";

function PendingCertificates() {

    const [certificates, setCertificates] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {

        fetchCertificates();

    }, []);

    const fetchCertificates = async () => {

        try {

            const res = await getPendingCertificates();

            setCertificates(res);

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="pendingcert-container">
            <Navbar showMenu={false} />

            <div className="pendingcert-header">

                <h1>Pending Certificates</h1>

                <p>
                    Review and verify certificates awaiting approval.
                </p>

            </div>

            <div className="pendingcert-grid">

                {
                    certificates.length === 0 ?

                        <div className="pendingcert-empty">

                            No Pending Certificates

                        </div>

                        :

                        certificates.map((certificate) => (

                            <div
                                key={certificate._id}
                                className="pendingcert-card"
                            >

                                <h3 className="pendingcert-title">
                                    {certificate.title}
                                </h3>

                                <p className="pendingcert-text">

                                    <strong>Issuer :</strong>

                                    {certificate.issuer}

                                </p>

                                <p className="pendingcert-text">

                                    <strong>Status :</strong>

                                    <span className="pendingcert-status">

                                        {certificate.status}

                                    </span>

                                </p>

                                <button
                                    className="pendingcert-btn"
                                    onClick={() =>
                                        navigate(
                                            `/organization/certificate/${certificate._id}`
                                        )
                                    }
                                >
                                    View Certificate
                                </button>

                            </div>

                        ))

                }

            </div>

        </div>

    );

}

export default PendingCertificates;