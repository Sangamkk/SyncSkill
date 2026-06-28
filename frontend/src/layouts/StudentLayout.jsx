import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import "../styles/studentDashboard.css";

function StudentLayout({ children }) {

    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (

        <div className="student-dashboard">

            <Navbar
                showMenu={true}
                toggleSidebar={() =>
                    setSidebarOpen(!sidebarOpen)
                }
            />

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
                        onClick={() =>
                            setSidebarOpen(false)
                        }
                    />
                }

                <div className="student-dashboard-content">

                    {children}

                </div>

            </div>

        </div>

    );

}

export default StudentLayout;