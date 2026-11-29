import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import EmployeeSidebar from "../../components/EmployeeSidebar";
import API from "../../services/api";

function EmployeeProfile() {

    const [employee, setEmployee] = useState({});

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {
        try {
            const response = await API.get("/employee/profile");
            setEmployee(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <>
            <Navbar />

            <div className="d-flex">

                <EmployeeSidebar />

                <div className="container-fluid p-4">

                    {/* Employee Profile Card */}
                    <div className="row justify-content-center">

                        <div className="col-lg-10">

                            <div className="card shadow-lg border-0">

                                {/* Blue Header */}
                                <div
                                    className="card-header text-white"
                                    style={{
                                        background:
                                            "linear-gradient(90deg,#0d6efd,#6610f2)"
                                    }}
                                >

                                    <h3 className="mb-0">
                                        👤 Employee Profile
                                    </h3>

                                    <small>
                                        Your personal information and job details
                                    </small>

                                </div>

                                <div className="card-body p-4">

                                    {/* Profile Photo */}
                                    <div className="text-center mb-5">

                                        {employee.photo ? (

                                            <img
                                                src={`http://localhost:8080/uploads/${employee.photo}`}
                                                alt="Employee"
                                                width="170"
                                                height="170"
                                                className="rounded-circle shadow border border-4 border-primary"
                                                style={{
                                                    objectFit: "cover"
                                                }}
                                            />

                                        ) : (

                                            <div
                                                className="rounded-circle bg-light border border-3 border-secondary d-inline-flex justify-content-center align-items-center shadow"
                                                style={{
                                                    width: "170px",
                                                    height: "170px",
                                                    fontSize: "70px"
                                                }}
                                            >
                                                👤
                                            </div>

                                        )}

                                        <h3 className="mt-3 mb-1">

                                            {employee.firstName} {employee.lastName}

                                        </h3>

                                        <span className="badge bg-primary fs-6">

                                            {employee.designation?.designationName}

                                        </span>

                                    </div>

                                    {/* Personal Information */}
                                    <h4 className="text-primary mb-3">
                                        📋 Personal Information
                                    </h4>

                                    <hr />

                                    <div className="row">

                                        {/* Employee Code */}
                                        <div className="col-md-6 mb-4">

                                            <label className="fw-bold">
                                                Employee Code
                                            </label>

                                            <input
                                                className="form-control form-control-lg bg-light"
                                                value={employee.employeeCode || ""}
                                                readOnly
                                            />

                                        </div>

                                        {/* Email */}
                                        <div className="col-md-6 mb-4">

                                            <label className="fw-bold">
                                                Email
                                            </label>

                                            <input
                                                className="form-control form-control-lg bg-light"
                                                value={employee.email || ""}
                                                readOnly
                                            />

                                        </div>

                                        {/* Phone */}
                                        <div className="col-md-6 mb-4">

                                            <label className="fw-bold">
                                                Phone Number
                                            </label>

                                            <input
                                                className="form-control form-control-lg bg-light"
                                                value={employee.phone || ""}
                                                readOnly
                                            />

                                        </div>

                                        {/* Gender */}
                                        <div className="col-md-6 mb-4">

                                            <label className="fw-bold">
                                                Gender
                                            </label>

                                            <input
                                                className="form-control form-control-lg bg-light"
                                                value={employee.gender || ""}
                                                readOnly
                                            />

                                        </div>

                                        {/* Date of Birth */}
                                        <div className="col-md-6 mb-4">

                                            <label className="fw-bold">
                                                Date of Birth
                                            </label>

                                            <input
                                                className="form-control form-control-lg bg-light"
                                                value={employee.dob || ""}
                                                readOnly
                                            />

                                        </div>

                                        {/* Joining Date */}
                                        <div className="col-md-6 mb-4">

                                            <label className="fw-bold">
                                                Joining Date
                                            </label>

                                            <input
                                                className="form-control form-control-lg bg-light"
                                                value={employee.joiningDate || ""}
                                                readOnly
                                            />

                                        </div>

                                        {/* Department */}
                                        <div className="col-md-6 mb-4">

                                            <label className="fw-bold">
                                                Department
                                            </label>

                                            <input
                                                className="form-control form-control-lg bg-light"
                                                value={
                                                    employee.department?.departmentName || ""
                                                }
                                                readOnly
                                            />

                                        </div>

                                        {/* Designation */}
                                        <div className="col-md-6 mb-4">

                                            <label className="fw-bold">
                                                Designation
                                            </label>

                                            <input
                                                className="form-control form-control-lg bg-light"
                                                value={
                                                    employee.designation?.designationName || ""
                                                }
                                                readOnly
                                            />

                                        </div>

                                        {/* Status */}
                                        <div className="col-md-6 mb-4">

                                            <label className="fw-bold">
                                                Status
                                            </label>

                                            <input
                                                className="form-control form-control-lg bg-light"
                                                value={employee.status || ""}
                                                readOnly
                                            />

                                        </div>

                                        {/* Address */}
                                        <div className="col-md-12 mb-4">

                                            <label className="fw-bold">
                                                Address
                                            </label>

                                            <textarea
                                                className="form-control bg-light"
                                                rows="4"
                                                value={employee.address || ""}
                                                readOnly
                                            ></textarea>

                                        </div>

                                    </div>

                                    <hr className="mt-4" />

                                    {/* Back Button */}
                                    <div className="text-end">

                                        <button
                                            className="btn btn-primary btn-lg px-4"
                                            onClick={() => window.history.back()}
                                        >
                                            ⬅ Back
                                        </button>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>
        </>
    );
}

export default EmployeeProfile;