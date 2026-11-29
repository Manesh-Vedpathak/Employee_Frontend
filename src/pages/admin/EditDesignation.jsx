import React, { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../../services/api";
import AdminSidebar from "../../components/AdminSidebar";
import Navbar from "../../components/Navbar";


function EditDesignation() {

    const { id } = useParams();
    const navigate = useNavigate();


    const [designation, setDesignation] = useState({
        designationName: "",
        description: ""
    });


    // =====================================================
    // LOAD DESIGNATION
    // =====================================================

    const loadDesignation = useCallback(async () => {

        try {

            const res = await API.get(
                `/admin/designations/${id}`
            );

            setDesignation(res.data);

        } catch (error) {

            console.error(error);

            alert("Failed to load designation");

        }

    }, [id]);


    // =====================================================
    // LOAD DESIGNATION WHEN PAGE OPENS
    // =====================================================

    useEffect(() => {

        loadDesignation();

    }, [loadDesignation]);


    // =====================================================
    // HANDLE INPUT CHANGE
    // =====================================================

    const handleChange = (e) => {

        setDesignation({
            ...designation,
            [e.target.name]: e.target.value
        });

    };


    // =====================================================
    // UPDATE DESIGNATION
    // =====================================================

    const updateDesignation = async (e) => {

        e.preventDefault();

        try {

            await API.put(
                `/admin/designations/${id}`,
                designation
            );

            alert(
                "Designation Updated Successfully"
            );

            navigate("/admin/designations");

        } catch (error) {

            console.error(error);

            alert(
                "Failed to update designation"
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
                                Designations
                            </li>

                            <li className="breadcrumb-item active">
                                Edit Designation
                            </li>

                        </ol>

                    </nav>


                    {/* =====================================================
                        FORM CONTAINER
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
                                        👔 Edit Designation
                                    </h3>

                                    <small>
                                        Update designation information
                                    </small>

                                </div>


                                {/* =====================================================
                                    CARD BODY
                                ===================================================== */}

                                <div className="card-body p-4">


                                    <form
                                        onSubmit={updateDesignation}
                                    >


                                        <div className="row">


                                            {/* =====================================================
                                                DESIGNATION INFORMATION
                                            ===================================================== */}

                                            <div className="col-12">

                                                <h4 className="text-warning mb-3">
                                                    👔 Designation Information
                                                </h4>

                                                <hr />

                                            </div>


                                            {/* =====================================================
                                                DESIGNATION NAME
                                            ===================================================== */}

                                            <div className="col-md-12 mb-4">

                                                <label className="form-label fw-bold">
                                                    Designation Name
                                                </label>

                                                <input
                                                    type="text"
                                                    className="form-control form-control-lg"
                                                    name="designationName"
                                                    placeholder="Enter Designation Name"
                                                    value={
                                                        designation.designationName
                                                    }
                                                    onChange={
                                                        handleChange
                                                    }
                                                    required
                                                />

                                                <small className="text-muted">
                                                    Example: Software Engineer,
                                                    HR Manager, Accountant
                                                </small>

                                            </div>


                                            {/* =====================================================
                                                DESCRIPTION
                                            ===================================================== */}

                                            <div className="col-md-12 mb-4">

                                                <label className="form-label fw-bold">
                                                    Description
                                                </label>

                                                <textarea
                                                    className="form-control"
                                                    rows="5"
                                                    name="description"
                                                    placeholder="Enter Designation Description"
                                                    value={
                                                        designation.description
                                                    }
                                                    onChange={
                                                        handleChange
                                                    }
                                                ></textarea>

                                                <small className="text-muted">
                                                    Describe the responsibilities
                                                    of this designation.
                                                </small>

                                            </div>


                                        </div>


                                        <hr className="mt-4" />


                                        {/* =====================================================
                                            ACTION BUTTONS
                                        ===================================================== */}

                                        <div className="d-flex justify-content-end">


                                            {/* CANCEL */}

                                            <button
                                                type="button"
                                                className="btn btn-outline-secondary btn-lg me-3 px-4"
                                                onClick={() =>
                                                    navigate(
                                                        "/admin/designations"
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
                                                💾 Update Designation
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


export default EditDesignation;