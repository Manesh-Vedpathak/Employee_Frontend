import React, { useState } from "react";
import API from "../../services/api";
import EmployeeSidebar from "../../components/EmployeeSidebar";
import Navbar from "../../components/Navbar";

function ApplyLeave() {

    const employeeId = localStorage.getItem("employeeId");

    const [leave, setLeave] = useState({
        leaveType: "",
        fromDate: "",
        toDate: "",
        reason: ""
    });

    const handleChange = (e) => {
        setLeave({
            ...leave,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await API.post(`/employee/leaves/${employeeId}`, leave);

            alert("Leave Applied Successfully");

            setLeave({
                leaveType: "",
                fromDate: "",
                toDate: "",
                reason: ""
            });

        } catch (error) {

            console.error(error);
            alert("Failed to Apply Leave");

        }
    };

    return (
        <>
            <Navbar />

            <div className="d-flex">

                <EmployeeSidebar />

                <div className="container-fluid p-4">

                    {/* Leave Application Form */}

                    <div className="row justify-content-center">

                        <div className="col-lg-8">

                            <div className="card shadow-lg border-0">

                                <div
                                    className="card-header text-white"
                                    style={{
                                        background:
                                            "linear-gradient(90deg,#0d6efd,#6610f2)"
                                    }}
                                >

                                    <h3 className="mb-0">
                                        📝 Leave Application Form
                                    </h3>

                                    <small>
                                        Fill in the details below to apply for leave.
                                    </small>

                                </div>


                                <div className="card-body p-4">

                                    <form onSubmit={handleSubmit}>

                                        <div className="row">

                                            {/* Leave Details */}

                                            <div className="col-12">

                                                <h4 className="text-primary mb-3">
                                                    📝 Leave Details
                                                </h4>

                                                <hr />

                                            </div>


                                            {/* Leave Type */}

                                            <div className="col-md-6 mb-4">

                                                <label className="form-label fw-bold">
                                                    Leave Type
                                                </label>

                                                <select
                                                    className="form-select form-select-lg"
                                                    name="leaveType"
                                                    value={leave.leaveType}
                                                    onChange={handleChange}
                                                    required
                                                >

                                                    <option value="">
                                                        Select Leave Type
                                                    </option>

                                                    <option value="Casual Leave">
                                                        Casual Leave
                                                    </option>

                                                    <option value="Sick Leave">
                                                        Sick Leave
                                                    </option>

                                                    <option value="Earned Leave">
                                                        Earned Leave
                                                    </option>

                                                </select>

                                            </div>


                                            {/* From Date */}

                                            <div className="col-md-6 mb-4">

                                                <label className="form-label fw-bold">
                                                    From Date
                                                </label>

                                                <input
                                                    type="date"
                                                    className="form-control form-control-lg"
                                                    name="fromDate"
                                                    value={leave.fromDate}
                                                    onChange={handleChange}
                                                    required
                                                />

                                            </div>


                                            {/* To Date */}

                                            <div className="col-md-6 mb-4">

                                                <label className="form-label fw-bold">
                                                    To Date
                                                </label>

                                                <input
                                                    type="date"
                                                    className="form-control form-control-lg"
                                                    name="toDate"
                                                    value={leave.toDate}
                                                    onChange={handleChange}
                                                    required
                                                />

                                            </div>


                                            {/* Reason */}

                                            <div className="col-md-12 mb-4">

                                                <label className="form-label fw-bold">
                                                    Reason
                                                </label>

                                                <textarea
                                                    className="form-control"
                                                    rows="5"
                                                    name="reason"
                                                    placeholder="Enter the reason for your leave..."
                                                    value={leave.reason}
                                                    onChange={handleChange}
                                                    required
                                                ></textarea>

                                                <small className="text-muted">
                                                    Provide a brief reason for your leave request.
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
                                                    setLeave({
                                                        leaveType: "",
                                                        fromDate: "",
                                                        toDate: "",
                                                        reason: ""
                                                    })
                                                }
                                            >
                                                ❌ Reset
                                            </button>


                                            <button
                                                type="submit"
                                                className="btn btn-primary btn-lg px-4"
                                            >
                                                📩 Apply Leave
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

export default ApplyLeave;