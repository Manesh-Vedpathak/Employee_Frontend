import React from "react";
import { Link } from "react-router-dom";

import {
    FaUsers,
    FaCalendarCheck,
    FaMoneyBillWave,
    FaUmbrellaBeach,
    FaChartLine,
    FaBell,
    FaArrowRight,
    FaShieldAlt,
    FaBuilding,
    FaBars,
    FaUserTie,
    FaUser,
    FaUserCheck
} from "react-icons/fa";

import "./Home.css";

function Home() {

    const features = [
        {
            icon: <FaUsers />,
            title: "Employee Management",
            description:
                "Manage employee profiles, personal information and organizational records."
        },
        {
            icon: <FaCalendarCheck />,
            title: "Attendance Management",
            description:
                "Track daily attendance and maintain accurate attendance records."
        },
        {
            icon: <FaUmbrellaBeach />,
            title: "Leave Management",
            description:
                "Apply for leave, review requests and manage employee leave records."
        },
        {
            icon: <FaMoneyBillWave />,
            title: "Payroll Management",
            description:
                "Manage employee salary details and payroll information."
        },
        {
            icon: <FaChartLine />,
            title: "Reports & Analytics",
            description:
                "View important employee information through reports and analytics."
        },
        {
            icon: <FaBell />,
            title: "Notifications",
            description:
                "Keep employees informed with important organizational updates."
        }
    ];

    return (
        <div className="home-page">

            {/* NAVBAR */}
            <nav className="navbar navbar-expand-lg home-navbar">

                <div className="container">

                    <Link className="navbar-brand home-brand" to="/">

                        <span className="brand-icon">
                            <FaBuilding />
                        </span>

                        Employee<span>Hub</span>

                    </Link>

                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#homeNavbar"
                        aria-controls="homeNavbar"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <FaBars />
                    </button>

                    <div
                        className="collapse navbar-collapse"
                        id="homeNavbar"
                    >

                        <ul className="navbar-nav mx-auto">

                            <li className="nav-item">
                                <a className="nav-link active" href="#home">
                                    Home
                                </a>
                            </li>

                            <li className="nav-item">
                                <a className="nav-link" href="#features">
                                    Features
                                </a>
                            </li>

                            <li className="nav-item">
                                <a className="nav-link" href="#about">
                                    About
                                </a>
                            </li>

                        </ul>

                        <Link to="/login" className="home-login-btn">
                            Login <FaArrowRight />
                        </Link>

                    </div>

                </div>

            </nav>


            {/* HERO SECTION */}
            <section className="home-hero" id="home">

                <div className="container">

                    <div className="row align-items-center gy-5">

                        {/* LEFT CONTENT */}
                        <div className="col-lg-6">

                            <div className="hero-badge">
                                <FaShieldAlt />
                                Smart Workforce Management
                            </div>

                            <h1>
                                Manage Your
                                <span> Workforce </span>
                                Smarter and Better.
                            </h1>

                            <p className="hero-description">
                                Simplify your organization's daily operations
                                with an all-in-one Employee Management System.
                                Manage employees, attendance, leaves, payroll
                                and more from one platform.
                            </p>

                            <div className="hero-buttons">

                                <Link to="/login" className="hero-primary-btn">
                                    Get Started <FaArrowRight />
                                </Link>

                                <a
                                    href="#features"
                                    className="hero-secondary-btn"
                                >
                                    Explore Features
                                </a>

                            </div>

                            <div className="hero-trust">
                                <FaShieldAlt />
                                Secure, organized and easy workforce management
                            </div>

                        </div>


                        {/* RIGHT EMPLOYEE ILLUSTRATION */}
                        <div className="col-lg-6">

                            <div className="employee-hero-visual">

                                {/* Decorative circles */}
                                <div className="employee-circle circle-one"></div>
                                <div className="employee-circle circle-two"></div>
                                <div className="employee-circle circle-three"></div>

                                {/* Floating icon */}
                                <div className="floating-icon floating-shield">
                                    <FaShieldAlt />
                                </div>

                                <div className="floating-icon floating-check">
                                    <FaUserCheck />
                                </div>

                                <div className="floating-icon floating-building">
                                    <FaBuilding />
                                </div>

                                {/* Main employee illustration */}
                                <div className="employee-main-card">

                                    <div className="employee-main-icon">
                                        <FaUserTie />
                                    </div>

                                    <div className="employee-main-decoration"></div>

                                </div>

                                {/* Left employee */}
                                <div className="employee-small-card employee-left">

                                    <div className="employee-small-icon employee-blue">
                                        <FaUser />
                                    </div>

                                </div>

                                {/* Right employee */}
                                <div className="employee-small-card employee-right">

                                    <div className="employee-small-icon employee-purple">
                                        <FaUser />
                                    </div>

                                </div>

                                {/* Bottom employee */}
                                <div className="employee-small-card employee-bottom">

                                    <div className="employee-small-icon employee-green">
                                        <FaUser />
                                    </div>

                                </div>

                                {/* Team label */}
                                <div className="employee-team-label">
                                    <FaUsers />
                                    <span>Our People, Our Strength</span>
                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </section>


            {/* FEATURES SECTION */}
            <section className="home-features" id="features">

                <div className="container">

                    <div className="section-heading">

                        <span>OUR FEATURES</span>

                        <h2>Everything You Need in One Place</h2>

                        <p>
                            Powerful tools to simplify employee and
                            organizational management.
                        </p>

                    </div>

                    <div className="row g-4">

                        {features.map((feature, index) => (

                            <div className="col-md-6 col-lg-4" key={index}>

                                <div className="feature-card">

                                    <div className="feature-icon">
                                        {feature.icon}
                                    </div>

                                    <h5>{feature.title}</h5>

                                    <p>{feature.description}</p>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            </section>


            {/* ABOUT SECTION */}
            <section className="home-about" id="about">

                <div className="container">

                    <div className="row align-items-center gy-4">

                        <div className="col-lg-6">

                            <span className="about-label">
                                ABOUT THE PROJECT
                            </span>

                            <h2>
                                A Smarter Way to Manage Your Organization
                            </h2>

                            <p>
                                EmployeeHub is an Employee Management System
                                designed to simplify workforce administration.
                                It provides separate access for administrators
                                and employees with role-based functionality.
                            </p>

                            <ul className="about-list">

                                <li>
                                    Easy employee record management
                                </li>

                                <li>
                                    Admin and employee role-based access
                                </li>

                                <li>
                                    Organized attendance and leave tracking
                                </li>

                                <li>
                                    Centralized payroll and notifications
                                </li>

                            </ul>

                            <Link to="/login" className="about-btn">
                                Access Your Account <FaArrowRight />
                            </Link>

                        </div>

                        <div className="col-lg-6">

                            <div className="about-visual">

                                <div className="about-visual-icon">
                                    <FaBuilding />
                                </div>

                                <h3>One Platform.</h3>

                                <h3>Complete Management.</h3>

                                <p>
                                    Bringing people and workplace operations
                                    together.
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </section>


            {/* FOOTER */}
            <footer className="home-footer">

                <div className="container">

                    <div className="footer-bottom">

                        <p className="developer-credit">
                            Project Developed by{" "}
                            <strong>Manesh Vedpathak</strong>
                        </p>

                    </div>

                </div>

            </footer>

        </div>
    );
}

export default Home;