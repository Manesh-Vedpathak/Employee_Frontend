import { useState } from "react";
import Navbar from "../../components/Navbar";
import EmployeeSidebar from "../../components/EmployeeSidebar";
import API from "../../services/api";

function ChangePassword() {

    const [form, setForm] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (form.newPassword !== form.confirmPassword) {

            alert(
                "New Password and Confirm Password do not match."
            );

            return;
        }

        try {

            const response = await API.post(
                "/employee/change-password",
                form
            );

            alert(response.data);

            setForm({
                currentPassword: "",
                newPassword: "",
                confirmPassword: ""
            });

        } catch (error) {

            alert(
                error.response?.data ||
                "Unable to change password."
            );

        }
    };


    return (
        <>
            <Navbar />

            <div className="d-flex">

                <EmployeeSidebar />

                <div className="container-fluid p-4">


                    {/* Password Settings */}

                    <div className="row justify-content-center">

                        <div className="col-lg-7">

                            <div className="card shadow-lg border-0">


                                {/* Card Header */}

                                <div
                                    className="card-header text-white"
                                    style={{
                                        background:
                                            "linear-gradient(90deg,#0d6efd,#6610f2)"
                                    }}
                                >

                                    <h3 className="mb-0">
                                        🔐 Password Settings
                                    </h3>

                                    <small>
                                        Enter your current and new password.
                                    </small>

                                </div>


                                {/* Card Body */}

                                <div className="card-body p-4">

                                    <form onSubmit={handleSubmit}>


                                        {/* Password Information */}

                                        <div className="row">

                                            <div className="col-12">

                                                <h4 className="text-primary mb-3">
                                                    🔒 Password Information
                                                </h4>

                                                <hr />

                                            </div>


                                            {/* Current Password */}

                                            <div className="col-md-12 mb-4">

                                                <label className="form-label fw-bold">
                                                    Current Password
                                                </label>

                                                <input
                                                    type="password"
                                                    className="form-control form-control-lg"
                                                    name="currentPassword"
                                                    placeholder="Enter Current Password"
                                                    value={
                                                        form.currentPassword
                                                    }
                                                    onChange={handleChange}
                                                    required
                                                />

                                            </div>


                                            {/* New Password */}

                                            <div className="col-md-12 mb-4">

                                                <label className="form-label fw-bold">
                                                    New Password
                                                </label>

                                                <input
                                                    type="password"
                                                    className="form-control form-control-lg"
                                                    name="newPassword"
                                                    placeholder="Enter New Password"
                                                    value={
                                                        form.newPassword
                                                    }
                                                    onChange={handleChange}
                                                    required
                                                />

                                            </div>


                                            {/* Confirm Password */}

                                            <div className="col-md-12 mb-4">

                                                <label className="form-label fw-bold">
                                                    Confirm Password
                                                </label>

                                                <input
                                                    type="password"
                                                    className="form-control form-control-lg"
                                                    name="confirmPassword"
                                                    placeholder="Confirm New Password"
                                                    value={
                                                        form.confirmPassword
                                                    }
                                                    onChange={handleChange}
                                                    required
                                                />

                                                <small className="text-muted">
                                                    Your new password should
                                                    be strong and match the
                                                    confirmation password.
                                                </small>

                                            </div>

                                        </div>


                                        <hr className="mt-4" />


                                        {/* Buttons */}

                                        <div className="d-flex justify-content-end">

                                            <button
                                                type="button"
                                                className="btn btn-outline-secondary btn-lg me-3"
                                                onClick={() =>
                                                    setForm({
                                                        currentPassword: "",
                                                        newPassword: "",
                                                        confirmPassword: ""
                                                    })
                                                }
                                            >
                                                ❌ Reset
                                            </button>


                                            <button
                                                type="submit"
                                                className="btn btn-primary btn-lg px-4"
                                            >
                                                🔒 Change Password
                                            </button>

                                        </div>

                                    </form>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>
        </>
    );
}

export default ChangePassword;