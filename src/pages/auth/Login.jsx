import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import API from "../../services/api";
import ForgotPassword from "./ForgotPassword";

import {
    FaBuilding,
    FaUsers,
    FaCalendarCheck,
    FaMoneyBillWave,
    FaUmbrellaBeach,
    FaArrowRight,
    FaShieldAlt,
    FaHome,
    FaUser,
    FaLock,
    FaEye,
    FaEyeSlash
} from "react-icons/fa";

import "./Auth.css";

function Login() {

    const navigate = useNavigate();

    const [showForgot, setShowForgot] = useState(false);

    const [showPassword, setShowPassword] = useState(false);

    const [login, setLogin] = useState({
        username: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);


    // HANDLE INPUT
    const handleChange = (e) => {

        setLogin({
            ...login,
            [e.target.name]: e.target.value
        });

    };


    // TOGGLE PASSWORD VISIBILITY
    const togglePassword = () => {

        setShowPassword((previous) => !previous);

    };


    // LOGIN API
    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);

        try {

            const res = await API.post(
                "/auth/login",
                login
            );

            localStorage.setItem("token", res.data.token);
            localStorage.setItem("role", res.data.role);

            if (res.data.username) {

                localStorage.setItem(
                    "username",
                    res.data.username
                );

            }

            if (res.data.employeeId) {

                localStorage.setItem(
                    "employeeId",
                    res.data.employeeId
                );

            }

            if (res.data.role === "ADMIN") {

                navigate("/admin/dashboard");

            } else {

                navigate("/employee-dashboard");

            }

        } catch (error) {

            console.error(error);

            if (error.response) {

                const message = error.response.data;

                alert(
                    typeof message === "string"
                        ? message
                        : message?.message || "Invalid username or password."
                );

            } else {

                alert("Server Not Responding");

            }

        } finally {

            setLoading(false);

        }

    };


    // SHOW FORGOT PASSWORD
    const openForgotPassword = () => {

        setShowForgot(true);

    };


    // RETURN TO LOGIN
    const backToLogin = () => {

        setShowForgot(false);

    };


    return (

        <div className="auth-page">

            {/* ================= NAVBAR ================= */}

            <nav className="navbar navbar-expand-lg auth-navbar">

                <div className="container">

                    <Link to="/" className="navbar-brand auth-brand">

                        <span className="auth-brand-icon">
                            <FaBuilding />
                        </span>

                        <span>
                            Employee<span className="brand-highlight">Hub</span>

                            <small>
                                Employee Management System
                            </small>
                        </span>

                    </Link>


                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#authNavbar"
                        aria-controls="authNavbar"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>


                    <div
                        className="collapse navbar-collapse"
                        id="authNavbar"
                    >

                        <ul className="navbar-nav mx-auto">

                            <li className="nav-item">
                                <Link to="/" className="nav-link">
                                    Home
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link
                                    to="/#features"
                                    className="nav-link"
                                >
                                    Features
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link
                                    to="/#about"
                                    className="nav-link"
                                >
                                    About
                                </Link>
                            </li>

                        </ul>


                        <Link
                            to="/login"
                            className="auth-navbar-login"
                        >
                            <FaUser />
                            Login
                        </Link>

                    </div>

                </div>

            </nav>


            {/* ================= MAIN AUTH CONTENT ================= */}

            <main className="auth-main">

                <div className="container-fluid auth-container">

                    <div className="row g-0 auth-layout">


                        {/* ================= LEFT BRANDING ================= */}

                        <div className="col-lg-6 auth-left">

                            <div className="auth-left-content">

                                <div className="auth-left-brand">

                                    <span className="auth-left-brand-icon">
                                        <FaBuilding />
                                    </span>

                                    <div>
                                        <h4>EmployeeHub</h4>

                                        <small>
                                            Employee Management System
                                        </small>
                                    </div>

                                </div>


                                <div className="auth-left-description">

                                    <span className="auth-eyebrow">
                                        <FaShieldAlt />
                                        SMART WORKFORCE MANAGEMENT
                                    </span>


                                    <h1>
                                        {showForgot
                                            ? "Secure Your Account."
                                            : "Manage Your Workforce With Confidence."
                                        }
                                    </h1>


                                    <p>
                                        {showForgot
                                            ? "Recover access to your employee account through secure account verification and password recovery."
                                            : "A centralized platform to manage employees, attendance, leaves, payroll and organizational information efficiently."
                                        }
                                    </p>

                                </div>


                                {/* FEATURES */}

                                <div className="auth-feature-grid">

                                    {showForgot ? (

                                        <>

                                            <div className="auth-feature">

                                                <FaShieldAlt />

                                                <div>
                                                    <h6>Secure Verification</h6>

                                                    <small>
                                                        Verify your registered account.
                                                    </small>
                                                </div>

                                            </div>


                                            <div className="auth-feature">

                                                <FaLock />

                                                <div>
                                                    <h6>Protected Access</h6>

                                                    <small>
                                                        Protect your account securely.
                                                    </small>
                                                </div>

                                            </div>


                                            <div className="auth-feature">

                                                <FaUser />

                                                <div>
                                                    <h6>Account Recovery</h6>

                                                    <small>
                                                        Recover your account access.
                                                    </small>
                                                </div>

                                            </div>


                                            <div className="auth-feature">

                                                <FaShieldAlt />

                                                <div>
                                                    <h6>Password Security</h6>

                                                    <small>
                                                        Create a new password safely.
                                                    </small>
                                                </div>

                                            </div>

                                        </>

                                    ) : (

                                        <>

                                            <div className="auth-feature">

                                                <FaUsers />

                                                <div>
                                                    <h6>Employee Management</h6>

                                                    <small>
                                                        Manage employee information.
                                                    </small>
                                                </div>

                                            </div>


                                            <div className="auth-feature">

                                                <FaCalendarCheck />

                                                <div>
                                                    <h6>Attendance</h6>

                                                    <small>
                                                        Track employee attendance.
                                                    </small>
                                                </div>

                                            </div>


                                            <div className="auth-feature">

                                                <FaUmbrellaBeach />

                                                <div>
                                                    <h6>Leave Management</h6>

                                                    <small>
                                                        Manage employee leaves.
                                                    </small>
                                                </div>

                                            </div>


                                            <div className="auth-feature">

                                                <FaMoneyBillWave />

                                                <div>
                                                    <h6>Payroll</h6>

                                                    <small>
                                                        Manage salary information.
                                                    </small>
                                                </div>

                                            </div>

                                        </>

                                    )}

                                </div>


                                <div className="auth-left-footer">

                                    <FaShieldAlt />

                                    Your information is protected with secure authentication.

                                </div>

                            </div>

                        </div>


                        {/* ================= RIGHT FORM ================= */}

                        <div className="col-lg-6 auth-right">

                            <div className="auth-form-wrapper">

                                {showForgot ? (

                                    <ForgotPassword
                                        onBack={backToLogin}
                                    />

                                ) : (

                                    <div className="auth-form-content">

                                        {/* LOGIN HEADER */}

                                        <div className="auth-form-heading">

                                            <div className="auth-form-icon">
                                                <FaUser />
                                            </div>

                                            <span className="auth-form-label">
                                                YOUR ACCOUNT
                                            </span>

                                            <h2>Welcome Back!</h2>

                                            <p>
                                                Enter your details to sign in
                                                to your account.
                                            </p>

                                        </div>


                                        {/* LOGIN FORM */}

                                        <form onSubmit={handleSubmit}>

                                            {/* USERNAME */}

                                            <div className="auth-input-group">

                                                <label>
                                                    Username
                                                </label>

                                                <div className="auth-input-wrapper">

                                                    <FaUser />

                                                    <input
                                                        type="text"
                                                        name="username"
                                                        placeholder="Enter your username"
                                                        value={login.username}
                                                        onChange={handleChange}
                                                        autoComplete="username"
                                                        required
                                                    />

                                                </div>

                                            </div>


                                            {/* PASSWORD */}

                                            <div className="auth-input-group">

                                                <div className="auth-label-row">

                                                    <label>
                                                        Password
                                                    </label>

                                                    <button
                                                        type="button"
                                                        className="auth-forgot-link"
                                                        onClick={openForgotPassword}
                                                    >
                                                        Forgot Password?
                                                    </button>

                                                </div>


                                                <div className="auth-input-wrapper auth-password-wrapper">

                                                    <FaLock className="auth-password-lock" />

                                                    <input
                                                        className="auth-password-input"
                                                        type={
                                                            showPassword
                                                                ? "text"
                                                                : "password"
                                                        }
                                                        name="password"
                                                        placeholder="Enter your password"
                                                        value={login.password}
                                                        onChange={handleChange}
                                                        autoComplete="current-password"
                                                        required
                                                    />

                                                    <button
                                                        type="button"
                                                        className="auth-password-toggle"
                                                        onClick={togglePassword}
                                                        aria-label={
                                                            showPassword
                                                                ? "Hide password"
                                                                : "Show password"
                                                        }
                                                        aria-pressed={showPassword}
                                                        title={
                                                            showPassword
                                                                ? "Hide password"
                                                                : "Show password"
                                                        }
                                                    >

                                                        {showPassword
                                                            ? <FaEyeSlash />
                                                            : <FaEye />
                                                        }

                                                    </button>

                                                </div>

                                            </div>


                                            {/* SIGN IN BUTTON */}

                                            <button
                                                type="submit"
                                                className="auth-submit-btn"
                                                disabled={loading}
                                            >

                                                {loading ? (

                                                    <>
                                                        <span className="spinner-border spinner-border-sm"></span>
                                                        Signing In...
                                                    </>

                                                ) : (

                                                    <>
                                                        Sign In
                                                        <FaArrowRight />
                                                    </>

                                                )}

                                            </button>

                                        </form>


                                        {/* BACK HOME */}

                                        <div className="auth-back-home">

                                            <Link to="/">
                                                <FaHome />
                                                Back to Home
                                            </Link>

                                        </div>


                                        {/* SECURITY NOTE */}

                                        <div className="auth-security-note">

                                            <FaShieldAlt />

                                            Your account is protected by secure authentication.

                                        </div>

                                    </div>

                                )}

                            </div>

                        </div>

                    </div>

                </div>

            </main>


            {/* ================= FOOTER ================= */}

            <footer className="auth-footer">

                Project Developed by{" "}
                <strong>Manesh Vedpathak</strong>

            </footer>

        </div>

    );

}

export default Login;