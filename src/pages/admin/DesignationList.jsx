import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../../services/api";
import AdminSidebar from "../../components/AdminSidebar";
import Navbar from "../../components/Navbar";

function DesignationList() {

    const [designations, setDesignations] = useState([]);
    const [keyword, setKeyword] = useState("");

    // Pagination
    const [currentPage, setCurrentPage] = useState(1);
    const recordsPerPage = 5;

    useEffect(() => {
        loadDesignations();
    }, []);

    const loadDesignations = async () => {

        try {

            const res = await API.get("/admin/designations");

            setDesignations(res.data);
            setCurrentPage(1);

        } catch (error) {

            console.error(error);

        }

    };

    const deleteDesignation = async (id) => {

        if (!window.confirm("Delete this designation?")) {
            return;
        }

        try {

            await API.delete(`/admin/designations/${id}`);

            loadDesignations();

        } catch (error) {

            console.error(error);

        }

    };

    const searchDesignation = async () => {

        if (keyword.trim() === "") {

            loadDesignations();

            return;
        }

        try {

            const res = await API.get(
                `/admin/designations/search?keyword=${keyword}`
            );

            setDesignations(res.data);
            setCurrentPage(1);

        } catch (error) {

            console.error(error);

        }

    };

    const resetSearch = () => {

        setKeyword("");

        loadDesignations();

    };

    // Pagination
    const lastIndex = currentPage * recordsPerPage;

    const firstIndex = lastIndex - recordsPerPage;

    const currentDesignations =
        designations.slice(firstIndex, lastIndex);

    const totalPages =
        Math.ceil(designations.length / recordsPerPage);


    return (

        <>
            <Navbar />

            <div className="d-flex">

                <AdminSidebar />

                <div className="container-fluid p-4">


                    {/* =========================================
                        DESIGNATION MANAGEMENT HEADER
                    ========================================= */}

                    <div className="card shadow border-0 mb-4">

                        <div className="card-body">

                            <h2 className="mb-1">
                                👔 Designation Management
                            </h2>

                            <p className="text-muted mb-0">
                                Manage and view all designations in the organization.
                            </p>

                        </div>

                    </div>


                    {/* =========================================
                        SEARCH / ADD DESIGNATION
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
                                        placeholder="🔍 Search Designation..."
                                        value={keyword}
                                        onChange={(e) =>
                                            setKeyword(e.target.value)
                                        }
                                    />

                                    <button
                                        className="btn btn-primary me-2"
                                        onClick={searchDesignation}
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
                                    className="btn btn-success"
                                    to="/admin/designations/add"
                                >
                                    ➕ Add Designation
                                </Link>

                            </div>

                        </div>

                    </div>


                    {/* =========================================
                        DESIGNATION TABLE
                    ========================================= */}

                    <div className="card shadow">

                        <div className="card-body">

                            <div className="table-responsive">

                                <table className="table table-hover align-middle">

                                    <thead className="table-dark">

                                        <tr>

                                            <th>#</th>

                                            <th>
                                                Designation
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

                                        {currentDesignations.length > 0 ? (

                                            currentDesignations.map(
                                                (des, index) => (

                                                    <tr key={des.id}>

                                                        <td>
                                                            <strong>
                                                                {firstIndex + index + 1}
                                                            </strong>
                                                        </td>


                                                        <td>

                                                            <span className="badge bg-primary fs-6 px-3 py-2">

                                                                {des.designationName}

                                                            </span>

                                                        </td>


                                                        <td>

                                                            {des.description}

                                                        </td>


                                                        <td>

                                                            <div className="d-flex">

                                                                <Link
                                                                    to={`/admin/designations/edit/${des.id}`}
                                                                    className="btn btn-warning btn-sm me-2"
                                                                >
                                                                    ✏ Edit
                                                                </Link>


                                                                <button
                                                                    className="btn btn-danger btn-sm"
                                                                    onClick={() =>
                                                                        deleteDesignation(
                                                                            des.id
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
                                                    No Designations Found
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
                                Total Designations : {designations.length}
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

export default DesignationList;