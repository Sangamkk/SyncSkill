import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import StudentLayout from "../layouts/StudentLayout";
import "../styles/studentDashboard.css";

function StudentDashboard() {

    const navigate = useNavigate();

    const [sidebarOpen, setSidebarOpen] = useState(false);

    const user = JSON.parse(
        localStorage.getItem("user")
    );

    return (
        <StudentLayout>
            <div className="student-dashboard">

                <Navbar
                    toggleSidebar={() =>
                        setSidebarOpen(!sidebarOpen)
                    } />

                <div className="student-dashboard-body">

                    <div
                        className={
                            sidebarOpen
                                ? "student-sidebar-wrapper open"
                                : "student-sidebar-wrapper"
                        }
                    >
                        <Sidebar />
                    </div>

                    {
                        sidebarOpen &&

                        <div
                            className="student-sidebar-overlay"
                            onClick={() => setSidebarOpen(false)}
                        />
                    }

                    <main className="student-dashboard-content">

                        <section className="student-welcome-card">

                            <h1>
                                Good Afternoon, {user?.name} 👋
                            </h1>

                            <p>
                                Manage your profile, skills,
                                certificates, projects and resume
                                from one place.
                            </p>

                        </section>

                        <section className="student-info-card">

                            <h3>
                                Student Information
                            </h3>

                            <p>

                                <strong>Email :</strong>

                                {user?.email}

                            </p>

                            <p>

                                <strong>Role :</strong>

                                {user?.role}

                            </p>

                        </section>

                        <section className="student-action-grid">

                            <button
                                className="student-action-btn"
                                onClick={() => navigate("/profile")}
                            >
                                👤
                                <span>Profile</span>
                            </button>

                            <button
                                className="student-action-btn"
                                onClick={() => navigate("/skills")}
                            >
                                💡
                                <span>Skills</span>
                            </button>

                            <button
                                className="student-action-btn"
                                onClick={() => navigate("/projects")}
                            >
                                📂
                                <span>Projects</span>
                            </button>

                            <button
                                className="student-action-btn"
                                onClick={() => navigate("/certificates")}
                            >
                                📜
                                <span>Certificates</span>
                            </button>

                            <button
                                className="student-action-btn"
                                onClick={() => navigate("/resume")}
                            >
                                📄
                                <span>Resume</span>
                            </button>

                        </section>

                    </main>

                </div>

            </div>


        </StudentLayout>


    );

}

export default StudentDashboard;