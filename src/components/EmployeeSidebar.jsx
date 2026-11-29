import { Link, useLocation } from "react-router-dom";

import {
    FaHome,
    FaUser,
    FaCalendarCheck,
    FaClipboardList,
    FaMoneyCheckAlt,
    FaBell,
    FaUserTie
} from "react-icons/fa";

function EmployeeSidebar() {

    const location = useLocation();

    const username =
        localStorage.getItem("username");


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


            {/* Employee Profile */}

            <div className="text-center py-4 border-bottom">

                <FaUserTie size={60} />

                <h4 className="mt-2 fw-bold">

                    {username || "Employee"}

                </h4>

                <small className="text-light">
                    Employee Portal
                </small>

            </div>


            {/* Menu */}

            <div className="p-3">


                {/* Dashboard */}

                <Link
                    style={menuStyle("/employee-dashboard")}
                    to="/employee-dashboard"
                >

                    <FaHome className="me-3" />

                    Dashboard

                </Link>


                {/* My Profile */}

                <Link
                    style={menuStyle("/employee/profile")}
                    to="/employee/profile"
                >

                    <FaUser className="me-3" />

                    My Profile

                </Link>


                {/* Attendance */}

                <Link
                    style={menuStyle("/employee/attendance")}
                    to="/employee/attendance"
                >

                    <FaCalendarCheck className="me-3" />

                    Attendance

                </Link>


                {/* Apply Leave */}

                <Link
                    style={menuStyle("/employee/apply-leave")}
                    to="/employee/apply-leave"
                >

                    <FaClipboardList className="me-3" />

                    Apply Leave

                </Link>


                {/* My Leave */}

                <Link
                    style={menuStyle("/employee/my-leaves")}
                    to="/employee/my-leaves"
                >

                    <FaClipboardList className="me-3" />

                    My Leave

                </Link>


                {/* Payroll */}

                <Link
                    style={menuStyle("/employee/payroll")}
                    to="/employee/payroll"
                >

                    <FaMoneyCheckAlt className="me-3" />

                    Payroll

                </Link>


                {/* Notifications */}

                <Link
                    style={menuStyle("/employee/notifications")}
                    to="/employee/notifications"
                >

                    <FaBell className="me-3" />

                    Notifications

                </Link>


            </div>

        </div>

    );

}

export default EmployeeSidebar;