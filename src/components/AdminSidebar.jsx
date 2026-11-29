import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import {
    FaUsers,
    FaBuilding,
    FaUserTie,
    FaCalendarCheck,
    FaClipboardList,
    FaMoneyCheckAlt,
    FaChartBar,
    FaFileAlt,
    FaBell,
    FaUserShield,
    FaHome,
    FaTimes
} from "react-icons/fa";

import "./DashboardResponsive.css";

function AdminSidebar() {

    const location = useLocation();

    const [isOpen, setIsOpen] = useState(false);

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
            path: "/admin/dashboard",
            label: "Dashboard",
            icon: <FaHome />
        },
        {
            path: "/admin/employees",
            label: "Employees",
            icon: <FaUsers />
        },
        {
            path: "/admin/departments",
            label: "Departments",
            icon: <FaBuilding />
        },
        {
            path: "/admin/designations",
            label: "Designations",
            icon: <FaUserTie />
        },
        {
            path: "/admin/attendance",
            label: "Attendance",
            icon: <FaCalendarCheck />
        },
        {
            path: "/admin/leavelist",
            label: "Leave Requests",
            icon: <FaClipboardList />
        },
        {
            path: "/admin/payroll",
            label: "Payroll",
            icon: <FaMoneyCheckAlt />
        },
        {
            path: "/admin/notifications",
            label: "Notifications",
            icon: <FaBell />
        },
        {
            path: "/admin/reports",
            label: "Reports",
            icon: <FaFileAlt />
        },
        {
            path: "/admin/analytics",
            label: "Analytics",
            icon: <FaChartBar />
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
                        <FaUserShield />
                    </div>

                    <h3>Admin</h3>

                    <span>Admin Portal</span>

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
                        MAIN MENU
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
                    <FaUserShield />
                    <span>Secure Admin Portal</span>
                </div>

            </aside>
        </>
    );
}

export default AdminSidebar;