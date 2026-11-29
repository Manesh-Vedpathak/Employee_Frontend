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
    FaHome
} from "react-icons/fa";


function AdminSidebar() {

    const location = useLocation();


    // =====================================================
    // MENU STYLE
    // =====================================================

    const menuStyle = (path) => ({
        backgroundColor:
            location.pathname === path
                ? "#0d6efd"
                : "transparent",

        color: "#fff",

        borderRadius: "10px",

        marginBottom: "8px",

        padding: "12px 15px",

        textDecoration: "none",

        display: "flex",

        alignItems: "center",

        fontWeight: "500",

        transition: "0.3s"
    });


    return (

        <div
            style={{
                width: "260px",
                minHeight: "100vh",

                background:
                    "linear-gradient(180deg,#0d6efd,#212529)",

                color: "white",

                boxShadow:
                    "3px 0 15px rgba(0,0,0,0.3)"
            }}
        >


            {/* =====================================================
                ADMIN HEADER
            ===================================================== */}

            <div
                className="text-center py-4 border-bottom"
            >

                <FaUserShield size={55} />

                <h3 className="mt-2 fw-bold">
                    Admin
                </h3>

                <small className="text-light">
                    Admin Portal
                </small>

            </div>


            {/* =====================================================
                MENU
            ===================================================== */}

            <div className="p-3">


                {/* Dashboard */}

                <Link
                    style={menuStyle("/admin/dashboard")}
                    to="/admin/dashboard"
                >

                    <FaHome className="me-3" />

                    Dashboard

                </Link>


                {/* Employees */}

                <Link
                    style={menuStyle("/admin/employees")}
                    to="/admin/employees"
                >

                    <FaUsers className="me-3" />

                    Employees

                </Link>


                {/* Departments */}

                <Link
                    style={menuStyle("/admin/departments")}
                    to="/admin/departments"
                >

                    <FaBuilding className="me-3" />

                    Departments

                </Link>


                {/* Designations */}

                <Link
                    style={menuStyle("/admin/designations")}
                    to="/admin/designations"
                >

                    <FaUserTie className="me-3" />

                    Designations

                </Link>


                {/* Attendance */}

                <Link
                    style={menuStyle("/admin/attendance")}
                    to="/admin/attendance"
                >

                    <FaCalendarCheck className="me-3" />

                    Attendance

                </Link>


                {/* Leave Requests */}

                <Link
                    style={menuStyle("/admin/leavelist")}
                    to="/admin/leavelist"
                >

                    <FaClipboardList className="me-3" />

                    Leave Requests

                </Link>


                {/* Payroll */}

                <Link
                    style={menuStyle("/admin/payroll")}
                    to="/admin/payroll"
                >

                    <FaMoneyCheckAlt className="me-3" />

                    Payroll

                </Link>


                {/* Notifications */}

                <Link
                    style={menuStyle("/admin/notifications")}
                    to="/admin/notifications"
                >

                    <FaBell className="me-3" />

                    Notifications

                </Link>


                {/* Reports */}

                <Link
                    style={menuStyle("/admin/reports")}
                    to="/admin/reports"
                >

                    <FaFileAlt className="me-3" />

                    Reports

                </Link>


                {/* Analytics */}

                <Link
                    style={menuStyle("/admin/analytics")}
                    to="/admin/analytics"
                >

                    <FaChartBar className="me-3" />

                    Analytics

                </Link>


            </div>

        </div>

    );

}


export default AdminSidebar;