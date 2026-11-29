import { useNavigate } from "react-router-dom";

import {
    FaSignOutAlt,
    FaBars,
    FaBuilding
} from "react-icons/fa";

import "./DashboardResponsive.css";

function Navbar() {

    const navigate = useNavigate();

    const role = localStorage.getItem("role");

    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("role");
        localStorage.removeItem("username");
        localStorage.removeItem("employeeId");

        navigate("/", { replace: true });
    };

    const openSidebar = () => {

        window.dispatchEvent(
            new Event("toggle-mobile-sidebar")
        );

    };

    const today = new Date().toLocaleDateString(
        "en-IN",
        {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }
    );

    const time = new Date().toLocaleTimeString(
        "en-IN",
        {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true
        }
    );

    return (

        <nav className="dashboard-navbar">

            <div className="dashboard-navbar-left">

                <button
                    type="button"
                    className="dashboard-hamburger"
                    onClick={openSidebar}
                    aria-label="Open navigation menu"
                >
                    <FaBars />
                </button>

                <div className="dashboard-brand-icon">
                    <FaBuilding />
                </div>

                <div className="dashboard-brand-text">
                    <h4>
                        Employee<span>Hub</span>
                    </h4>

                    <small>
                        Employee Management System
                    </small>
                </div>

            </div>

            <div className="dashboard-navbar-right">

                <div className="dashboard-date">

                    <strong>{today}</strong>

                    <small>{time}</small>

                </div>

                <div className="dashboard-role">
                    {role || "USER"}
                </div>

                <button
                    type="button"
                    className="dashboard-logout-btn"
                    onClick={logout}
                >
                    <FaSignOutAlt />

                    <span>Logout</span>
                </button>

            </div>

        </nav>

    );
}

export default Navbar;