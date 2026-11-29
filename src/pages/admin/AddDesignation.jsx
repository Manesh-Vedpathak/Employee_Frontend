import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";
import AdminSidebar from "../../components/AdminSidebar";
import Navbar from "../../components/Navbar";
import { FaUserTie, FaSave, FaTimes } from "react-icons/fa";

function AddDesignation() {

    const navigate = useNavigate();

    const [designation, setDesignation] = useState({
        designationName: "",
        description: ""
    });

    const handleChange = (e) => {
        setDesignation({
            ...designation,
            [e.target.name]: e.target.value
        });
    };

    const saveDesignation = async (e) => {

        e.preventDefault();

        try {

            await API.post("/admin/designations", designation);

            alert("Designation Added Successfully");

            navigate("/admin/designations");

        } catch (error) {

            console.error(error);

            alert("Failed to Add Designation");

        }
    };

    return (
<>
    <Navbar />

    <div className="d-flex">

        <AdminSidebar />

        <div className="container-fluid p-4">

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

                                <FaUserTie className="me-2" />

                                Add New Designation

                            </h3>

                            <small>
                                Create a new designation for employees
                            </small>

                        </div>

                        <div className="card-body p-4">

                            <form onSubmit={saveDesignation}>

                                <div className="row">
                                    {/* Designation Information */}

<div className="col-12">

    <h4 className="text-primary mb-3">
        👔 Designation Information
    </h4>

    <hr />

</div>

<div className="col-md-12 mb-4">

    <label className="form-label fw-bold">
        Designation Name
    </label>

    <input
        type="text"
        className="form-control form-control-lg"
        name="designationName"
        placeholder="Enter Designation Name"
        value={designation.designationName}
        onChange={handleChange}
        required
    />

    <small className="text-muted">
        Example: Software Engineer, HR Manager, Accountant
    </small>

</div>

<div className="col-md-12 mb-4">

    <label className="form-label fw-bold">
        Description
    </label>

    <textarea
        className="form-control"
        rows="5"
        name="description"
        placeholder="Enter Designation Description"
        value={designation.description}
        onChange={handleChange}
    ></textarea>

    <small className="text-muted">
        Describe the responsibilities and duties of this designation.
    </small>

</div>
</div> {/* Close row */}

<hr className="mt-4" />

<div className="d-flex justify-content-end">

    <button
        type="button"
        className="btn btn-outline-secondary btn-lg me-3 px-4"
        onClick={() => navigate("/admin/designations")}
    >
        <FaTimes className="me-2" />
        Cancel
    </button>

    <button
        type="submit"
        className="btn btn-success btn-lg px-4"
    >
        <FaSave className="me-2" />
        Save Designation
    </button>

</div>

</form>

</div> {/* card-body */}

</div> {/* card */}

</div> {/* col-lg-8 */}

</div> {/* row */}

</div> {/* container-fluid */}

</div> {/* d-flex */}

</>

);

}

export default AddDesignation;