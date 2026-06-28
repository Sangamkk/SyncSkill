import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    searchCertificate,
    verifyBlockchain
} from "../../services/companyService";

import "../../styles/searchCertificate.css";
import Navbar from "../../components/Navbar";

function SearchCertificate() {

    const [email, setEmail] = useState("");

    const [certificate, setCertificate] = useState(null);

    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    const searchHandler = async (e) => {

        e.preventDefault();

        try {

            const res = await searchCertificate(email);

            setCertificate(res);

            setMessage("");

        } catch (error) {

            setCertificate(null);

            setMessage(

                error.response?.data?.message ||

                "Certificate Not Found"

            );

        }

    };

    return (

        <div className="searchcert-container">
            <Navbar showMenu={false} />

            <div className="searchcert-header">

                <h1>Search Certificate</h1>

                <p>
                    Search student certificates using the registered email.
                </p>

            </div>

            <form
                className="searchcert-form"
                onSubmit={searchHandler}
            >

                <input

                    className="searchcert-input"

                    type="email"

                    placeholder="Enter Student Email"

                    value={email}

                    onChange={(e) =>
                        setEmail(e.target.value)
                    }

                />

                <button
                    className="searchcert-search-btn"
                    type="submit"
                >
                    Search
                </button>

            </form>

            {

                message &&

                <p className="searchcert-message">

                    {message}

                </p>

            }

            {

                certificate &&

                <div className="searchcert-grid">

                    {

                        certificate.certificates.map((cert) => (

                            <div
                                key={cert._id}
                                className="searchcert-card"
                            >

                                <h2 className="searchcert-title">

                                    {cert.title}

                                </h2>

                                <p>

                                    <strong>Student :</strong>

                                    {certificate.studentName}

                                </p>

                                <p>

                                    <strong>Issuer :</strong>

                                    {cert.issuer}

                                </p>

                                <p>

                                    <strong>Status :</strong>

                                    {cert.status}

                                </p>

                                <p>

                                    <strong>AI Result :</strong>

                                    {cert.aiPrediction}

                                </p>

                                <p>

                                    <strong>Confidence :</strong>

                                    {cert.confidence}%

                                </p>

                                <button
                                    className="searchcert-verify-btn"
                                    onClick={async () => {

                                        const blockchain =
                                            await verifyBlockchain(cert._id);

                                        navigate(
                                            "/verification-result",
                                            {
                                                state: {
                                                    ...cert,
                                                    studentName: certificate.studentName,
                                                    verified: blockchain.verified
                                                }
                                            }
                                        );

                                    }}
                                >

                                    Verify Certificate

                                </button>

                            </div>

                        ))

                    }

                </div>

            }

        </div>

    );

}

export default SearchCertificate;