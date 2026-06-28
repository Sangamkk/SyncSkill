import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getVerificationHistory } from "../../services/organizationService";
import Navbar from "../../components/Navbar";
import "../../styles/verificationHistory.css";

function VerificationHistory() {

    const [history, setHistory] = useState([]);

    const navigate = useNavigate();

    useEffect(() => {

        fetchHistory();

    }, []);

    const fetchHistory = async () => {

        try {

            const res = await getVerificationHistory();

            setHistory(res);

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="history-container">

            <Navbar showMenu={false} />

            <div className="history-header">

                <h1>
                    Rejected Certificates
                </h1>

                <p>
                    Review certificates rejected during verification.
                </p>

            </div>

            <div className="history-grid">

                {

                    history

                    .filter(
                        c => c.status === "Rejected"
                    )

                    .map((certificate)=>(

                        <div
                            key={certificate._id}
                            className="history-card"
                        >

                            <h2 className="history-title">

                                {certificate.title}

                            </h2>

                            <p>

                                <strong>Student :</strong>

                                {certificate.studentName || "N/A"}

                            </p>

                            <p>

                                <strong>Issuer :</strong>

                                {certificate.issuer}

                            </p>

                            <p>

                                <strong>Status :</strong>

                                <span className="history-status">

                                    {certificate.status}

                                </span>

                            </p>

                            <button
                                className="history-view-btn"
                                onClick={() =>
                                    navigate(`/organization/certificate/${certificate._id}`)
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

export default VerificationHistory;