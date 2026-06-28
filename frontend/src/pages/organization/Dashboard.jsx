import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { getOrganizationDashboard } from "../../services/organizationService";
import "../../styles/organizationDashboard.css";

function Dashboard() {

    const navigate = useNavigate();

    const [dashboard, setDashboard] = useState({

        pendingCertificates: 0,
        verifiedCertificates: 0,
        rejectedCertificates: 0

    });

    useEffect(() => {

        fetchDashboard();

    }, []);

    const fetchDashboard = async () => {

        try {

            const data = await getOrganizationDashboard();

            setDashboard(data);

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <>

            <Navbar
                showMenu={false}
                toggleSidebar={() =>
                    setSidebarOpen(!sidebarOpen)
                }
            />

            <div className="orgdashboard-container">

                <div className="orgdashboard-header">

                    <h1>Organization Dashboard</h1>

                    <p>
                        Manage and verify uploaded certificates.
                    </p>

                </div>

                <div className="orgdashboard-grid">

                    <div className="orgdashboard-card">

                        <h3>Pending Certificates</h3>

                        <h1>{dashboard.pendingCertificates}</h1>

                        <button
                            className="orgdashboard-btn"
                            onClick={() =>
                                navigate("/organization/pending")
                            }
                        >
                            View Pending
                        </button>

                    </div>

                    <div className="orgdashboard-card">

                        <h3>Verified Certificates</h3>

                        <h1>{dashboard.verifiedCertificates}</h1>

                        <button
                            className="orgdashboard-btn"
                            onClick={() =>
                                navigate("/organization/verified")
                            }
                        >
                            View Verified
                        </button>

                    </div>

                    <div className="orgdashboard-card">

                        <h3>Rejected Certificates</h3>

                        <h1>{dashboard.rejectedCertificates}</h1>

                        <button
                            className="orgdashboard-btn"
                            onClick={() =>
                                navigate("/organization/history")
                            }
                        >
                            View History
                        </button>

                    </div>

                </div>

            </div>

        </>

    );

}

export default Dashboard;