import React, { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../../services/api";
import AdminSidebar from "../../components/AdminSidebar";
import Navbar from "../../components/Navbar";


function EditDepartment() {

    const { id } = useParams();
    const navigate = useNavigate();


    const [department, setDepartment] = useState({
        departmentName: "",
        description: ""
    });


    // =====================================================
    // LOAD DEPARTMENT
    // =====================================================

    const loadDepartment = useCallback(async () => {

        try {

            const res = await API.get(
                `/admin/departments/${id}`
            );

            setDepartment(res.data);

        } catch (error) {

            console.error(error);

            alert("Failed to load department");

        }

    }, [id]);


    // =====================================================
    // LOAD DEPARTMENT WHEN PAGE OPENS
    // =====================================================

    useEffect(() => {

        loadDepartment();

    }, [loadDepartment]);


    // =====================================================
    // HANDLE INPUT CHANGE
    // =====================================================

    const handleChange = (e) => {

        setDepartment({
            ...department,
            [e.target.name]: e.target.value
        });

    };


    // =====================================================
    // UPDATE DEPARTMENT
    // =====================================================

    const updateDepartment = async (e) => {

        e.preventDefault();

        try {

            await API.put(
                `/admin/departments/${id}`,
                department
            );

            alert(
                "Department Updated Successfully"
            );

            navigate("/admin/departments");

        } catch (error) {

            console.error(error);

            alert(
                "Failed to update department"
            );

        }

    };


    return (

        <>

            <Navbar />


            <div className="d-flex">


                {/* =====================================================
                    ADMIN SIDEBAR
                ===================================================== */}

                <AdminSidebar />


                {/* =====================================================
                    MAIN CONTENT
                ===================================================== */}

                <div className="container-fluid p-4">


                    {/* =====================================================
                        BREADCRUMB
                    ===================================================== */}

                    <nav aria-label="breadcrumb">

                        <ol className="breadcrumb">

                            <li className="breadcrumb-item">
                                Dashboard
                            </li>

                            <li className="breadcrumb-item">
                                Departments
                            </li>

                            <li className="breadcrumb-item active">
                                Edit Department
                            </li>

                        </ol>

                    </nav>


                    {/* =====================================================
                        FORM
                    ===================================================== */}

                    <div className="row justify-content-center">

                        <div className="col-lg-8">


                            <div className="card shadow-lg border-0">


                                {/* =====================================================
                                    CARD HEADER
                                ===================================================== */}

                                <div
                                    className="card-header text-white"
                                    style={{
                                        background:
                                            "linear-gradient(90deg,#ffc107,#fd7e14)"
                                    }}
                                >

                                    <h3 className="mb-0">
                                        🏢 Edit Department
                                    </h3>

                                    <small>
                                        Update department information
                                    </small>

                                </div>


                                {/* =====================================================
                                    CARD BODY
                                ===================================================== */}

                                <div className="card-body p-4">


                                    <form
                                        onSubmit={updateDepartment}
                                    >


                                        <div className="row">


                                            {/* =====================================================
                                                DEPARTMENT INFORMATION
                                            ===================================================== */}

                                            <div className="col-12">

                                                <h4 className="text-warning mb-3">
                                                    🏢 Department Information
                                                </h4>

                                                <hr />

                                            </div>


                                            {/* =====================================================
                                                DEPARTMENT NAME
                                            ===================================================== */}

                                            <div className="col-md-12 mb-4">

                                                <label className="form-label fw-bold">
                                                    Department Name
                                                </label>

                                                <input
                                                    type="text"
                                                    className="form-control form-control-lg"
                                                    name="departmentName"
                                                    placeholder="Enter Department Name"
                                                    value={
                                                        department.departmentName
                                                    }
                                                    onChange={
                                                        handleChange
                                                    }
                                                    required
                                                />

                                                <small className="text-muted">
                                                    Example: Information Technology,
                                                    Human Resources, Finance
                                                </small>

                                            </div>


                                            {/* =====================================================
                                                DESCRIPTION
                                            ===================================================== */}

                                            <div className="col-md-12 mb-4">

                                                <label className="form-label fw-bold">
                                                    Department Description
                                                </label>

                                                <textarea
                                                    className="form-control"
                                                    rows="5"
                                                    name="description"
                                                    placeholder="Enter Department Description"
                                                    value={
                                                        department.description
                                                    }
                                                    onChange={
                                                        handleChange
                                                    }
                                                ></textarea>

                                                <small className="text-muted">
                                                    Describe the responsibilities
                                                    and purpose of this department.
                                                </small>

                                            </div>


                                        </div>


                                        <hr className="mt-4" />


                                        {/* =====================================================
                                            BUTTONS
                                        ===================================================== */}

                                        <div className="d-flex justify-content-end">


                                            {/* CANCEL */}

                                            <button
                                                type="button"
                                                className="btn btn-outline-secondary btn-lg me-3 px-4"
                                                onClick={() =>
                                                    navigate(
                                                        "/admin/departments"
                                                    )
                                                }
                                            >
                                                ❌ Cancel
                                            </button>


                                            {/* UPDATE */}

                                            <button
                                                type="submit"
                                                className="btn btn-warning btn-lg px-4"
                                            >
                                                💾 Update Department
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


export default EditDepartment;