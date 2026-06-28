import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../components/Navbar";
import "../../styles/companyDashboard.css";

function CompanyDashboard() {

    const navigate = useNavigate();

    const [dashboard, setDashboard] = useState({

        totalCertificates: 0

    });

    useEffect(() => {

        const fetchDashboard = async () => {

            try {

                const token = localStorage.getItem("token");

                const res = await axios.get(

                    "http://localhost:5000/api/company/dashboard",

                    {
                        headers:{
                            Authorization:`Bearer ${token}`
                        }
                    }

                );

                setDashboard(res.data);

            } catch (error) {

                console.log(error);

            }

        };

        fetchDashboard();

    }, []);

    const logout = () => {

        localStorage.clear();

        navigate("/login");

    };

    return (

        <>

            <Navbar showMenu={false} />

            <div className="companydashboard-container">

                <div className="companydashboard-header">

                    <h1>
                        Company Dashboard
                    </h1>

                    <p>
                        Search and verify blockchain certificates.
                    </p>

                </div>

                <div className="companydashboard-grid">

                    <div className="companydashboard-card">

                        <h3>
                            Verified Certificates
                        </h3>

                        <h1>
                            {dashboard.totalCertificates}
                        </h1>

                        <button
                            className="companydashboard-btn"
                            onClick={() =>
                                navigate("/search-certificate")
                            }
                        >
                            Search Certificate
                        </button>

                    </div>

                </div>

                <div className="companydashboard-actions">

                    {/* <button
                        className="companydashboard-logout-btn"
                        onClick={logout}
                    >
                        Logout
                    </button> */}

                </div>

            </div>

        </>

    );

}

export default CompanyDashboard;