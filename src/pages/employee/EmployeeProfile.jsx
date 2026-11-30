import { useEffect, useState } from "react";

import Navbar from "../../components/Navbar";
import EmployeeSidebar from "../../components/EmployeeSidebar";
import API from "../../services/api";


/* =========================================
   GET EMPLOYEE PHOTO URL
========================================= */

const getEmployeePhotoUrl = (photo) => {

    if (!photo) return null;

    // If photo is already a complete URL
    if (/^https?:\/\//i.test(photo)) {
        return photo;
    }

    try {

        // Get deployed backend URL from Axios
        const backendOrigin = new URL(
            API.defaults.baseURL
        ).origin;

        // Get filename from database
        const fileName = photo.split("/").pop();

        return `${backendOrigin}/uploads/${encodeURIComponent(fileName)}`;

    } catch (error) {

        console.error("Invalid backend URL:", error);

        return null;
    }
};


/* =========================================
   EMPLOYEE PROFILE
========================================= */

function EmployeeProfile() {

    const [employee, setEmployee] = useState({});

    const [loading, setLoading] = useState(true);

    const [imageError, setImageError] = useState(false);


    /* =====================================
       LOAD EMPLOYEE PROFILE
    ===================================== */

    useEffect(() => {

        loadProfile();

    }, []);


    const loadProfile = async () => {

        try {

            setLoading(true);

            const response = await API.get("/employee/profile");

            setEmployee(response.data);

            setImageError(false);

        } catch (error) {

            console.error(
                "Error loading employee profile:",
                error
            );

        } finally {

            setLoading(false);

        }
    };


    /* =====================================
       PHOTO URL
    ===================================== */

    const photoUrl = getEmployeePhotoUrl(employee.photo);


    /* =====================================
       EMPLOYEE INITIALS
    ===================================== */

    const initials = (
        `${employee.firstName || ""} ${employee.lastName || ""}`
    )
        .trim()
        .split(/\s+/)
        .map(name => name.charAt(0))
        .join("")
        .substring(0, 2)
        .toUpperCase();


    /* =====================================
       UI
    ===================================== */

    return (

        <>

            <Navbar />

            <div className="d-flex">

                <EmployeeSidebar />

                <div className="container-fluid p-4">

                    {/* PROFILE CARD */}

                    <div className="row justify-content-center">

                        <div className="col-lg-10">

                            <div className="card shadow-lg border-0">

                                {/* BLUE HEADER */}

                                <div
                                    className="card-header text-white"
                                    style={{
                                        background:
                                            "linear-gradient(90deg,#0d6efd,#6610f2)",
                                        padding: "22px"
                                    }}
                                >

                                    <h3 className="mb-1">

                                        👤 Employee Profile

                                    </h3>

                                    <small>

                                        Your personal information and job details

                                    </small>

                                </div>


                                <div className="card-body p-4">

                                    {loading ? (

                                        <div className="text-center p-5">

                                            <div className="spinner-border text-primary"></div>

                                            <p className="mt-3">
                                                Loading employee profile...
                                            </p>

                                        </div>

                                    ) : (

                                        <>

                                            {/* =================================
                                                PROFILE PHOTO
                                            ================================= */}

                                            <div className="text-center mb-5">

                                                {photoUrl && !imageError ? (

                                                    <img
                                                        key={employee.photo}
                                                        src={photoUrl}
                                                        alt="Employee Profile"
                                                        width="170"
                                                        height="170"
                                                        loading="eager"
                                                        onError={() => {
                                                            console.error(
                                                                "Employee photo failed:",
                                                                photoUrl
                                                            );
                                                            setImageError(true);
                                                        }}
                                                        className="rounded-circle shadow border border-4 border-primary"
                                                        style={{
                                                            width: "170px",
                                                            height: "170px",
                                                            objectFit: "cover",
                                                            objectPosition: "center",
                                                            background: "#f1f5f9"
                                                        }}
                                                    />

                                                ) : (

                                                    <div
                                                        className="rounded-circle bg-light border border-3 border-secondary d-inline-flex justify-content-center align-items-center shadow"
                                                        style={{
                                                            width: "170px",
                                                            height: "170px",
                                                            fontSize: "48px",
                                                            fontWeight: "700",
                                                            color: "#0d6efd"
                                                        }}
                                                    >

                                                        {initials || "👤"}

                                                    </div>

                                                )}


                                                <h3 className="mt-3 mb-1">

                                                    {employee.firstName}{" "}
                                                    {employee.lastName}

                                                </h3>


                                                <span className="badge bg-primary fs-6">

                                                    {employee.designation?.designationName || "Employee"}

                                                </span>

                                            </div>


                                            {/* =================================
                                                PERSONAL INFORMATION
                                            ================================= */}

                                            <h4 className="text-primary mb-3">

                                                📋 Personal Information

                                            </h4>

                                            <hr />


                                            <div className="row">

                                                {/* EMPLOYEE CODE */}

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


                                                {/* EMAIL */}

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


                                                {/* PHONE */}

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


                                                {/* GENDER */}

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


                                                {/* DATE OF BIRTH */}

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


                                                {/* JOINING DATE */}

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


                                                {/* DEPARTMENT */}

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


                                                {/* DESIGNATION */}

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


                                                {/* STATUS */}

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


                                                {/* ADDRESS */}

                                                <div className="col-md-12 mb-4">

                                                    <label className="fw-bold">
                                                        Address
                                                    </label>

                                                    <textarea
                                                        className="form-control bg-light"
                                                        rows="4"
                                                        value={employee.address || ""}
                                                        readOnly
                                                    />

                                                </div>

                                            </div>


                                            <hr className="mt-4" />


                                            {/* BACK BUTTON */}

                                            <div className="text-end">

                                                <button
                                                    className="btn btn-primary btn-lg px-4"
                                                    onClick={() =>
                                                        window.history.back()
                                                    }
                                                >

                                                    ⬅ Back

                                                </button>

                                            </div>

                                        </>

                                    )}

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