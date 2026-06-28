import { Link, useNavigate } from "react-router-dom";
import {
    FaHome,
    FaUser,
    FaCode,
    FaProjectDiagram,
    FaCertificate,
    FaUpload,
    FaFileAlt,
    FaSignOutAlt
} from "react-icons/fa";

import "../styles/sidebar.css";

function Sidebar() {

    const navigate = useNavigate();

    const logout = () => {

        localStorage.clear();

        navigate("/login");

    };

    return (

        <div className="sidebar-content">

            <h2 className="sidebar-logo">
                SyncSkill
            </h2>

            <ul className="sidebar-menu">

                <li className="sidebar-item">
                    <Link
                        className="sidebar-link"
                        to="/student-dashboard"
                    >
                        <FaHome className="sidebar-icon" />
                        Dashboard
                    </Link>
                </li>

                <li className="sidebar-item">
                    <Link
                        className="sidebar-link"
                        to="/profile"
                    >
                        <FaUser className="sidebar-icon" />
                        Profile
                    </Link>
                </li>

                <li className="sidebar-item">
                    <Link
                        className="sidebar-link"
                        to="/skills"
                    >
                        <FaCode className="sidebar-icon" />
                        Skills
                    </Link>
                </li>

                <li className="sidebar-item">
                    <Link
                        className="sidebar-link"
                        to="/projects"
                    >
                        <FaProjectDiagram className="sidebar-icon" />
                        Projects
                    </Link>
                </li>

                <li className="sidebar-item">
                    <Link
                        className="sidebar-link"
                        to="/certificates"
                    >
                        <FaCertificate className="sidebar-icon" />
                        Certificates
                    </Link>
                </li>

                <li className="sidebar-item">
                    <Link
                        className="sidebar-link"
                        to="/upload-certificate"
                    >
                        <FaUpload className="sidebar-icon" />
                        Upload Certificate
                    </Link>
                </li>

                <li className="sidebar-item">
                    <Link
                        className="sidebar-link"
                        to="/resume"
                    >
                        <FaFileAlt className="sidebar-icon" />
                        Resume
                    </Link>
                </li>

            </ul>

            <button
                className="sidebar-logout-btn"
                onClick={logout}
            >
                <FaSignOutAlt className="sidebar-icon" />
                Logout
            </button>

        </div>

    );

}

export default Sidebar;