import { useLocation } from "react-router-dom";
import "../pages.css";

function VerificationResult() {

    const location = useLocation();

    const certificate = location.state;
    console.log("Location State:", location.state);
    console.log("Verified Value:", location.state.verified);
    console.log("Type:", typeof location.state.verified);

    if (!certificate) {

        return (
            <div className="verification-page">

                <h2>No Certificate Found</h2>

            </div>
        );

    }

    return (

        <div className="verification-page">

            <h1>
                Certificate Verification
            </h1>

            <div className="verification-card">

                <h2>
                    {certificate.title}
                </h2>

                <p>

                    <strong>Student : </strong>

                    {certificate.studentName}

                </p>

                <p>

                    <strong>Issuer : </strong>

                    {certificate.issuer}

                </p>

                <p>

                    <strong>AI Prediction : </strong>

                    {certificate.aiPrediction}

                </p>

                <p>

                    <strong>Confidence : </strong>

                    {certificate.confidence}%

                </p>

                <p>

                    <strong>Status : </strong>

                    {certificate.status}

                </p>

                <p>
                    <strong>Blockchain : </strong>

                    {
                        certificate.verified
                            ? "✅ Verified"
                            : "❌ Tampered"
                    }
                </p>

                <a
                    href={`http://localhost:5000/${certificate.certificateUrl.replace(/\\/g, "/")}`}
                    target="_blank"
                    rel="noreferrer"
                >

                    <button>

                        View Certificate

                    </button>

                </a>

            </div>

        </div>

    );

}

export default VerificationResult;