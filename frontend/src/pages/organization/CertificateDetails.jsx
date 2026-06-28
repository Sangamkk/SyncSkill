import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
    getCertificateById,
    predictCertificate,
    approveCertificate,
    rejectCertificate
} from "../../services/organizationService";

import "../../styles/certificateDetails.css";

function CertificateDetails() {

    const { id } = useParams();

    const [certificate, setCertificate] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        fetchCertificate();

    }, []);

    const fetchCertificate = async () => {

        try {

            const data = await getCertificateById(id);

            setCertificate(data);

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);

        }

    };

    const predictHandler = async () => {

        try {

            const result = await predictCertificate(id);

            setCertificate(result);

        } catch (error) {

            alert(error.response?.data?.message || "Prediction Failed");

        }

    };

    const approveHandler = async () => {

        try {

            await approveCertificate(id);

            alert("Certificate Approved");

            fetchCertificate();

        } catch (error) {

            alert(error.response?.data?.message || "Approval Failed");

        }

    };

    const rejectHandler = async () => {

        try {

            await rejectCertificate(id);

            alert("Certificate Rejected");

            fetchCertificate();

        } catch (error) {

            alert(error.response?.data?.message || "Rejection Failed");

        }

    };

    if (loading) {

        return (
            <h2 className="certdetails-loading">
                Loading...
            </h2>
        );

    }

    if (!certificate) {

        return (
            <h2 className="certdetails-loading">
                Certificate Not Found
            </h2>
        );

    }

    return (

        <div className="certdetails-container">

            <div className="certdetails-card">

                <h1 className="certdetails-title">
                    Certificate Details
                </h1>

                <div className="certdetails-info">

                    <h2>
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

                        <span className="certdetails-status">

                            {certificate.status}

                        </span>

                    </p>

                </div>

                <div className="certdetails-image-wrapper">

                    <img
                        src={`http://localhost:5000/${certificate.certificateUrl}`}
                        alt="Certificate"
                        className="certdetails-image"
                    />

                </div>

                <div className="certdetails-ai">

                    <h3>
                        AI Verification
                    </h3>

                    <p>

                        <strong>Prediction :</strong>

                        {certificate.aiPrediction || "Not Predicted"}

                    </p>

                    <p>

                        <strong>Confidence :</strong>

                        {certificate.confidence || "--"}%

                    </p>

                </div>

                {/* Pending Certificate */}

                {
                    certificate.status === "Pending" && (

                        <>

                            <button
                                className="certdetails-predict-btn"
                                onClick={predictHandler}
                            >
                                Predict Certificate
                            </button>

                            <div className="certdetails-actions">

                                <button
                                    className="certdetails-approve-btn"
                                    onClick={approveHandler}
                                >
                                    Approve
                                </button>

                                <button
                                    className="certdetails-reject-btn"
                                    onClick={rejectHandler}
                                >
                                    Reject
                                </button>

                            </div>

                        </>

                    )
                }

                {/* Verified */}

                {
                    certificate.status === "Verified" && (

                        <div className="certdetails-success">

                            ✅ Certificate Successfully Verified

                        </div>

                    )
                }

                {/* Rejected */}

                {
                    certificate.status === "Rejected" && (

                        <div className="certdetails-failed">

                            ❌ Certificate Rejected

                        </div>

                    )
                }

            </div>

        </div>

    );

}

export default CertificateDetails;