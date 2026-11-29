import { useState } from "react";

import API from "../../services/api";

import {
    FaLock,
    FaShieldAlt,
    FaCheckCircle,
    FaArrowRight,
    FaArrowLeft,
    FaUser,
    FaEnvelope
} from "react-icons/fa";

function ForgotPassword({ onBack }) {

    const [step, setStep] = useState(1);

    const [form, setForm] = useState({
        username: "",
        email: "",
        newPassword: "",
        confirmPassword: ""
    });

    const [loading, setLoading] = useState(false);


    // HANDLE INPUT
    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };


    // STEP 1 - VERIFY ACCOUNT
    const handleVerify = async (e) => {

        e.preventDefault();

        if (!form.username.trim()) {
            alert("Please enter your username.");
            return;
        }

        if (!form.email.trim()) {
            alert("Please enter your email.");
            return;
        }

        setLoading(true);

        try {

            const response = await API.post(
                "/auth/forgot-password",
                {
                    username: form.username,
                    email: form.email
                }
            );

            const message = response.data;

            alert(
                typeof message === "string"
                    ? message
                    : message?.message || "Account verified successfully."
            );

            setStep(2);

        } catch (error) {

            console.error(error);

            const message = error.response?.data;

            alert(
                typeof message === "string"
                    ? message
                    : message?.message || "Username and email could not be verified."
            );

        } finally {

            setLoading(false);

        }

    };


    // STEP 2 - RESET PASSWORD
    const handleResetPassword = async (e) => {

        e.preventDefault();

        if (form.newPassword.length < 6) {

            alert("Password must contain at least 6 characters.");

            return;

        }

        if (form.newPassword !== form.confirmPassword) {

            alert("New Password and Confirm Password do not match.");

            return;

        }

        setLoading(true);

        try {

            const response = await API.post(
                "/auth/reset-password",
                {
                    username: form.username,
                    email: form.email,
                    newPassword: form.newPassword,
                    confirmPassword: form.confirmPassword
                }
            );

            const message = response.data;

            alert(
                typeof message === "string"
                    ? message
                    : message?.message || "Password reset successfully."
            );

            // Return to Login without changing the page.
            onBack();

        } catch (error) {

            console.error(error);

            const message = error.response?.data;

            alert(
                typeof message === "string"
                    ? message
                    : message?.message || "Unable to reset password."
            );

        } finally {

            setLoading(false);

        }

    };


    // CHANGE ACCOUNT
    const changeAccount = () => {

        setForm({
            username: "",
            email: "",
            newPassword: "",
            confirmPassword: ""
        });

        setStep(1);

    };


    return (

        <div className="auth-form-content forgot-form-content">

            {/* HEADER */}

            <div className="auth-form-heading">

                <div className="auth-form-icon">
                    <FaLock />
                </div>

                <span className="auth-form-label">
                    ACCOUNT RECOVERY
                </span>

                <h2>Forgot Password?</h2>

                <p>
                    {step === 1
                        ? "Enter your account details to continue."
                        : "Create a new password for your account."
                    }
                </p>

            </div>


            {/* STEP INDICATOR */}

            <div className="forgot-stepper">

                <div className="forgot-step">

                    <span className={step === 1 ? "step-active" : "step-completed"}>
                        {step === 1 ? "1" : <FaCheckCircle />}
                    </span>

                    <small>Verify</small>

                </div>


                <div className={`forgot-step-line ${step === 2 ? "line-completed" : ""}`}></div>


                <div className="forgot-step">

                    <span className={step === 2 ? "step-active" : "step-inactive"}>
                        2
                    </span>

                    <small>Reset</small>

                </div>

            </div>


            {/* STEP 1 */}

            {step === 1 && (

                <form onSubmit={handleVerify}>

                    <div className="auth-input-group">

                        <label>Username</label>

                        <div className="auth-input-wrapper">

                            <FaUser />

                            <input
                                type="text"
                                name="username"
                                placeholder="Enter your username"
                                value={form.username}
                                onChange={handleChange}
                                autoComplete="username"
                                required
                            />

                        </div>

                    </div>


                    <div className="auth-input-group">

                        <label>Registered Email</label>

                        <div className="auth-input-wrapper">

                            <FaEnvelope />

                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your registered email"
                                value={form.email}
                                onChange={handleChange}
                                autoComplete="email"
                                required
                            />

                        </div>

                        <small className="auth-input-help">
                            Use the email associated with your account.
                        </small>

                    </div>


                    <button
                        type="submit"
                        className="auth-submit-btn"
                        disabled={loading}
                    >

                        {loading ? (

                            <>
                                <span className="spinner-border spinner-border-sm"></span>
                                Verifying...
                            </>

                        ) : (

                            <>
                                Verify Account
                                <FaArrowRight />
                            </>

                        )}

                    </button>

                </form>

            )}


            {/* STEP 2 */}

            {step === 2 && (

                <form onSubmit={handleResetPassword}>

                    <div className="verified-account">

                        <FaCheckCircle />

                        <div>

                            <strong>Account Verified</strong>

                            <small>{form.username}</small>

                            <small>{form.email}</small>

                        </div>

                    </div>


                    <div className="auth-input-group">

                        <label>New Password</label>

                        <div className="auth-input-wrapper">

                            <FaLock />

                            <input
                                type="password"
                                name="newPassword"
                                placeholder="Enter new password"
                                value={form.newPassword}
                                onChange={handleChange}
                                autoComplete="new-password"
                                required
                                minLength={6}
                            />

                        </div>

                        <small className="auth-input-help">
                            Minimum 6 characters.
                        </small>

                    </div>


                    <div className="auth-input-group">

                        <label>Confirm Password</label>

                        <div className="auth-input-wrapper">

                            <FaLock />

                            <input
                                type="password"
                                name="confirmPassword"
                                placeholder="Confirm new password"
                                value={form.confirmPassword}
                                onChange={handleChange}
                                autoComplete="new-password"
                                required
                            />

                        </div>

                    </div>


                    <button
                        type="submit"
                        className="auth-submit-btn"
                        disabled={loading}
                    >

                        {loading ? (

                            <>
                                <span className="spinner-border spinner-border-sm"></span>
                                Resetting Password...
                            </>

                        ) : (

                            <>
                                Reset Password
                                <FaArrowRight />
                            </>

                        )}

                    </button>


                    <button
                        type="button"
                        className="auth-secondary-link"
                        onClick={changeAccount}
                    >
                        Change Username / Email
                    </button>

                </form>

            )}


            {/* BACK TO LOGIN */}

            <div className="auth-back-home">

                <button
                    type="button"
                    onClick={onBack}
                >
                    <FaArrowLeft />
                    Back to Login
                </button>

            </div>


            {/* SECURITY NOTE */}

            <div className="auth-security-note">

                <FaShieldAlt />

                Your account is protected by secure authentication.

            </div>

        </div>

    );

}

export default ForgotPassword;