import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";
import AdminSidebar from "../../components/AdminSidebar";
import Navbar from "../../components/Navbar";

function AddDepartment() {

    const navigate = useNavigate();

    const [department, setDepartment] = useState({
        departmentName: "",
        description: ""
    });

    const { departmentName, description } = department;

    const handleChange = (e) => {
        setDepartment({
            ...department,
            [e.target.name]: e.target.value
        });
    };

    const saveDepartment = async (e) => {

        e.preventDefault();

        try {

            await API.post("/admin/departments", department);

            alert("Department Added Successfully");

            navigate("/admin/departments");

        } catch (error) {

            console.error(error);

            alert("Failed to Add Department");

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

                                🏢 Add New Department

                            </h3>

                            <small>
                                Create a new department for your organization
                            </small>

                        </div>

                        <div className="card-body p-4">

                            <form onSubmit={saveDepartment}>

                                <div className="row">
                                    {/* Department Information */}

<div className="col-12">

    <h4 className="text-primary mb-3">
        🏢 Department Information
    </h4>

    <hr />

</div>

<div className="col-md-12 mb-4">

    <label className="form-label fw-bold">
        Department Name
    </label>

    <input
        type="text"
        className="form-control form-control-lg"
        name="departmentName"
        placeholder="Enter Department Name"
        value={departmentName}
        onChange={handleChange}
        required
    />

    <small className="text-muted">
        Example: Information Technology, Human Resources, Finance
    </small>

</div>

<div className="col-md-12 mb-4">

    <label className="form-label fw-bold">
        Department Description
    </label>

    <textarea
        className="form-control"
        rows="5"
        name="description"
        placeholder="Enter Department Description..."
        value={description}
        onChange={handleChange}
    ></textarea>

    <small className="text-muted">
        Describe the responsibilities and purpose of this department.
    </small>

</div>
</div> {/* Close row */}

<hr className="mt-4" />

<div className="d-flex justify-content-end">

    <button
        type="button"
        className="btn btn-outline-secondary btn-lg me-3 px-4"
        onClick={() => navigate("/admin/departments")}
    >
        ❌ Cancel
    </button>

    <button
        type="submit"
        className="btn btn-success btn-lg px-4"
    >
        💾 Save Department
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

export default AddDepartment;