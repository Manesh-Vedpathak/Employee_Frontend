import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../../services/api";
import Navbar from "../../components/Navbar";
import AdminSidebar from "../../components/AdminSidebar";

function DepartmentList() {

    const [departments, setDepartments] = useState([]);
    const [keyword, setKeyword] = useState("");

    // Pagination
    const [currentPage, setCurrentPage] = useState(1);
    const recordsPerPage = 5;

    useEffect(() => {
        loadDepartments();
    }, []);

    const loadDepartments = async () => {
        try {
            const res = await API.get("/admin/departments");
            setDepartments(res.data);
            setCurrentPage(1);
        } catch (error) {
            console.error(error);
        }
    };

    const deleteDepartment = async (id) => {

        if (!window.confirm("Delete this department?")) return;

        try {

            await API.delete(`/admin/departments/${id}`);

            loadDepartments();

        } catch (error) {

            console.error(error);

        }

    };

    const searchDepartment = async () => {

        if (keyword.trim() === "") {
            loadDepartments();
            return;
        }

        try {

            const res = await API.get(
                `/admin/departments/search?keyword=${keyword}`
            );

            setDepartments(res.data);
            setCurrentPage(1);

        } catch (error) {

            console.error(error);

        }

    };

    const resetSearch = () => {

        setKeyword("");
        loadDepartments();

    };

    // Pagination
    const lastIndex = currentPage * recordsPerPage;
    const firstIndex = lastIndex - recordsPerPage;

    const currentDepartments =
        departments.slice(firstIndex, lastIndex);

    const totalPages =
        Math.ceil(departments.length / recordsPerPage);


    return (

        <>
            <Navbar />

            <div className="d-flex">

                <AdminSidebar />

                <div className="container-fluid p-4">


                    {/* =========================================
                        DEPARTMENT MANAGEMENT HEADER
                    ========================================= */}

                    <div className="card shadow border-0 mb-4">

                        <div className="card-body">

                            <h2 className="mb-1">
                                🏢 Department Management
                            </h2>

                            <p className="text-muted mb-0">
                                Manage and view all departments in the organization.
                            </p>

                        </div>

                    </div>


                    {/* =========================================
                        SEARCH / ADD DEPARTMENT
                    ========================================= */}

                    <div className="card shadow-sm mb-4">

                        <div className="card-body">

                            <div className="d-flex justify-content-between align-items-center">

                                <div
                                    className="d-flex"
                                    style={{ width: "70%" }}
                                >

                                    <input
                                        type="text"
                                        className="form-control me-2"
                                        placeholder="🔍 Search Department..."
                                        value={keyword}
                                        onChange={(e) =>
                                            setKeyword(e.target.value)
                                        }
                                    />

                                    <button
                                        className="btn btn-primary me-2"
                                        onClick={searchDepartment}
                                    >
                                        🔍 Search
                                    </button>

                                    <button
                                        className="btn btn-secondary"
                                        onClick={resetSearch}
                                    >
                                        🔄 Reset
                                    </button>

                                </div>


                                <Link
                                    to="/admin/departments/add"
                                    className="btn btn-success"
                                >
                                    ➕ Add Department
                                </Link>

                            </div>

                        </div>

                    </div>


                    {/* =========================================
                        DEPARTMENT TABLE
                    ========================================= */}

                    <div className="card shadow">

                        <div className="card-body">

                            <div className="table-responsive">

                                <table className="table table-hover align-middle">

                                    <thead className="table-dark">

                                        <tr>

                                            <th>#</th>

                                            <th>
                                                Department Name
                                            </th>

                                            <th>
                                                Description
                                            </th>

                                            <th>
                                                Action
                                            </th>

                                        </tr>

                                    </thead>


                                    <tbody>

                                        {currentDepartments.length > 0 ? (

                                            currentDepartments.map(
                                                (dept, index) => (

                                                    <tr key={dept.id}>

                                                        <td>
                                                            <strong>
                                                                {firstIndex + index + 1}
                                                            </strong>
                                                        </td>


                                                        <td>

                                                            <span className="badge bg-primary fs-6 px-3 py-2">

                                                                {dept.departmentName}

                                                            </span>

                                                        </td>


                                                        <td>

                                                            {dept.description}

                                                        </td>


                                                        <td>

                                                            <div className="d-flex">

                                                                <Link
                                                                    to={`/admin/departments/edit/${dept.id}`}
                                                                    className="btn btn-warning btn-sm me-2"
                                                                >
                                                                    ✏ Edit
                                                                </Link>


                                                                <button
                                                                    className="btn btn-danger btn-sm"
                                                                    onClick={() =>
                                                                        deleteDepartment(
                                                                            dept.id
                                                                        )
                                                                    }
                                                                >
                                                                    🗑 Delete
                                                                </button>

                                                            </div>

                                                        </td>

                                                    </tr>

                                                )
                                            )

                                        ) : (

                                            <tr>

                                                <td
                                                    colSpan="4"
                                                    className="text-center py-4"
                                                >
                                                    No Departments Found
                                                </td>

                                            </tr>

                                        )}

                                    </tbody>

                                </table>

                            </div>

                        </div>

                    </div>


                    {/* =========================================
                        PAGINATION
                    ========================================= */}

                    <div className="d-flex justify-content-between align-items-center mt-4">

                        <div>

                            <strong>
                                Total Departments : {departments.length}
                            </strong>

                        </div>


                        <div>

                            <button
                                className="btn btn-outline-primary me-2"
                                disabled={currentPage === 1}
                                onClick={() =>
                                    setCurrentPage(currentPage - 1)
                                }
                            >
                                ⬅ Previous
                            </button>


                            <span className="fw-bold">

                                Page {currentPage} of {totalPages}

                            </span>


                            <button
                                className="btn btn-outline-primary ms-2"
                                disabled={
                                    currentPage === totalPages ||
                                    totalPages === 0
                                }
                                onClick={() =>
                                    setCurrentPage(currentPage + 1)
                                }
                            >
                                Next ➡
                            </button>

                        </div>

                    </div>


                </div>

            </div>

        </>

    );

}

export default DepartmentList;