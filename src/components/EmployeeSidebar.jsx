import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import {
    FaHome,
    FaUser,
    FaCalendarCheck,
    FaClipboardList,
    FaMoneyCheckAlt,
    FaBell,
    FaUserTie,
    FaTimes
} from "react-icons/fa";

import "./DashboardResponsive.css";

function EmployeeSidebar() {

    const location = useLocation();

    const [isOpen, setIsOpen] = useState(false);

    const username =
        localStorage.getItem("username") || "Employee";

    useEffect(() => {

        const openMenu = () => setIsOpen(true);

        window.addEventListener(
            "toggle-mobile-sidebar",
            openMenu
        );

        return () => {
            window.removeEventListener(
                "toggle-mobile-sidebar",
                openMenu
            );
        };

    }, []);

    useEffect(() => {
        setIsOpen(false);
    }, [location.pathname]);

    const closeSidebar = () => {
        setIsOpen(false);
    };

    const menuItems = [
        {
            path: "/employee-dashboard",
            label: "Dashboard",
            icon: <FaHome />
        },
        {
            path: "/employee/profile",
            label: "My Profile",
            icon: <FaUser />
        },
        {
            path: "/employee/attendance",
            label: "Attendance",
            icon: <FaCalendarCheck />
        },
        {
            path: "/employee/apply-leave",
            label: "Apply Leave",
            icon: <FaClipboardList />
        },
        {
            path: "/employee/my-leaves",
            label: "My Leave",
            icon: <FaClipboardList />
        },
        {
            path: "/employee/payroll",
            label: "Payroll",
            icon: <FaMoneyCheckAlt />
        },
        {
            path: "/employee/notifications",
            label: "Notifications",
            icon: <FaBell />
        }
    ];

    return (
        <>
            {isOpen && (
                <button
                    type="button"
                    className="dashboard-sidebar-overlay"
                    aria-label="Close navigation menu"
                    onClick={closeSidebar}
                />
            )}

            <aside
                className={`dashboard-sidebar ${
                    isOpen ? "sidebar-open" : ""
                }`}
            >

                <div className="sidebar-header">

                    <div className="sidebar-profile-icon">
                        <FaUserTie />
                    </div>

                    <h3>{username}</h3>

                    <span>Employee Portal</span>

                    <button
                        type="button"
                        className="sidebar-close-btn"
                        onClick={closeSidebar}
                        aria-label="Close sidebar"
                    >
                        <FaTimes />
                    </button>

                </div>

                <nav className="sidebar-menu">

                    <div className="sidebar-section-label">
                        MY WORKSPACE
                    </div>

                    {menuItems.map((item) => {

                        const isActive =
                            location.pathname === item.path;

                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                onClick={closeSidebar}
                                className={`sidebar-menu-link ${
                                    isActive ? "active" : ""
                                }`}
                            >
                                <span className="sidebar-menu-icon">
                                    {item.icon}
                                </span>

                                <span>{item.label}</span>
                            </Link>
                        );

                    })}

                </nav>

                <div className="sidebar-footer">
                    <FaUserTie />
                    <span>Employee Workspace</span>
                </div>

            </aside>
        </>
    );
}

export default EmployeeSidebar;