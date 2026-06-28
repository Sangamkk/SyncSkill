import { FaUserCircle, FaSignOutAlt } from "react-icons/fa";
import "../styles/navbar.css";

function Navbar({ showMenu = true, toggleSidebar }) {

    const user = JSON.parse(
        localStorage.getItem("user")
    );

    return (

        <nav className="navbar">

            <div className="navbar-left">

                {
                    showMenu &&

                    <button
                        className="navbar-menu-btn"
                        onClick={toggleSidebar}
                    >
                        ☰
                    </button>
                }

                <h2 className="navbar-logo">
                    SyncSkill
                </h2>

            </div>

            <div className="navbar-right">

                <div className="navbar-user">

                    <FaUserCircle />

                    <span>
                        {user?.name}
                    </span>

                </div>

                <button
                    className="navbar-logout-btn"
                    onClick={() => {

                        localStorage.clear();

                        window.location.href = "/login";

                    }}
                >

                    <FaSignOutAlt />

                    Logout

                </button>

            </div>

        </nav>

    );

}

export default Navbar;