import React, { useEffect, useState } from "react";
import API from "../../services/api";
import Navbar from "../../components/Navbar";
import AdminSidebar from "../../components/AdminSidebar";

function LeaveList() {

    const [leaves, setLeaves] = useState([]);
    const [keyword, setKeyword] = useState("");

    // Pagination
    const [currentPage, setCurrentPage] = useState(1);
    const recordsPerPage = 5;

    useEffect(() => {
        loadLeaves();
    }, []);

    const loadLeaves = async () => {

        try {

            const res = await API.get("/admin/leaves");

            setLeaves(res.data);

            setCurrentPage(1);

        } catch (err) {

            console.error(err);
            alert("Failed to load leaves");

        }

    };

    const approveLeave = async (id) => {

        try {

            await API.put(`/admin/leaves/${id}/approve`);

            alert("Leave Approved");

            loadLeaves();

        } catch (err) {

            console.error(err);
            alert("Approval Failed");

        }

    };

    const rejectLeave = async (id) => {

        try {

            await API.put(`/admin/leaves/${id}/reject`);

            alert("Leave Rejected");

            loadLeaves();

        } catch (err) {

            console.error(err);
            alert("Rejection Failed");

        }

    };

    const searchLeave = () => {

        if (keyword.trim() === "") {

            loadLeaves();

            return;

        }

        const filtered = leaves.filter((leave) =>

            leave.employee?.firstName
                ?.toLowerCase()
                .includes(keyword.toLowerCase()) ||

            leave.employee?.lastName
                ?.toLowerCase()
                .includes(keyword.toLowerCase())

        );

        setLeaves(filtered);
        setCurrentPage(1);

    };

    const resetSearch = () => {

        setKeyword("");

        loadLeaves();

    };

    // Pagination
    const lastIndex = currentPage * recordsPerPage;

    const firstIndex = lastIndex - recordsPerPage;

    const currentLeaves =
        leaves.slice(firstIndex, lastIndex);

    const totalPages =
        Math.ceil(leaves.length / recordsPerPage);


    return (

        <>
            <Navbar />

            <div className="d-flex">

                <AdminSidebar />

                <div className="container-fluid p-4">


                    {/* =========================================
                        LEAVE REQUEST MANAGEMENT HEADER
                    ========================================= */}

                    <div className="card shadow border-0 mb-4">

                        <div className="card-body">

                            <h2 className="mb-1">
                                📝 Leave Request Management
                            </h2>

                            <p className="text-muted mb-0">
                                Manage and review employee leave requests.
                            </p>

                        </div>

                    </div>


                    {/* =========================================
                        SUMMARY CARDS
                    ========================================= */}

                    <div className="row mb-4">

                        <div className="col-md-4">

                            <div className="card bg-warning text-dark shadow">

                                <div className="card-body text-center">

                                    <h6>
                                        Pending Leaves
                                    </h6>

                                    <h2>
                                        {
                                            leaves.filter(
                                                l =>
                                                    l.status ===
                                                    "PENDING"
                                            ).length
                                        }
                                    </h2>

                                </div>

                            </div>

                        </div>


                        <div className="col-md-4">

                            <div className="card bg-success text-white shadow">

                                <div className="card-body text-center">

                                    <h6>
                                        Approved Leaves
                                    </h6>

                                    <h2>
                                        {
                                            leaves.filter(
                                                l =>
                                                    l.status ===
                                                    "APPROVED"
                                            ).length
                                        }
                                    </h2>

                                </div>

                            </div>

                        </div>


                        <div className="col-md-4">

                            <div className="card bg-danger text-white shadow">

                                <div className="card-body text-center">

                                    <h6>
                                        Rejected Leaves
                                    </h6>

                                    <h2>
                                        {
                                            leaves.filter(
                                                l =>
                                                    l.status ===
                                                    "REJECTED"
                                            ).length
                                        }
                                    </h2>

                                </div>

                            </div>

                        </div>

                    </div>


                    {/* =========================================
                        SEARCH
                    ========================================= */}

                    <div className="card shadow-sm mb-4">

                        <div className="card-body">

                            <div className="row">

                                <div className="col-md-6">

                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="🔍 Search Employee..."
                                        value={keyword}
                                        onChange={(e) =>
                                            setKeyword(e.target.value)
                                        }
                                    />

                                </div>


                                <div className="col-md-6">

                                    <button
                                        className="btn btn-primary me-2"
                                        onClick={searchLeave}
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

                            </div>

                        </div>

                    </div>


                    {/* =========================================
                        LEAVE REQUEST TABLE
                    ========================================= */}

                    <div className="card shadow">

                        <div className="card-header bg-primary text-white">

                            <h4 className="mb-0">
                                Leave Requests
                            </h4>

                        </div>


                        <div className="card-body">

                            <div className="table-responsive">

                                <table className="table table-hover align-middle">

                                    <thead className="table-dark">

                                        <tr>

                                            <th>#</th>

                                            <th>
                                                Employee
                                            </th>

                                            <th>
                                                Leave Type
                                            </th>

                                            <th>
                                                From
                                            </th>

                                            <th>
                                                To
                                            </th>

                                            <th>
                                                Reason
                                            </th>

                                            <th>
                                                Status
                                            </th>

                                            <th>
                                                Action
                                            </th>

                                        </tr>

                                    </thead>


                                    <tbody>

                                        {currentLeaves.length > 0 ? (

                                            currentLeaves.map(
                                                (leave, index) => (

                                                    <tr key={leave.id}>

                                                        <td>
                                                            {firstIndex + index + 1}
                                                        </td>


                                                        <td>

                                                            <strong>

                                                                {
                                                                    leave.employee
                                                                        ? `${leave.employee.firstName} ${leave.employee.lastName}`
                                                                        : "-"
                                                                }

                                                            </strong>

                                                        </td>


                                                        <td>

                                                            <span className="badge bg-info">

                                                                {leave.leaveType}

                                                            </span>

                                                        </td>


                                                        <td>
                                                            {leave.fromDate}
                                                        </td>


                                                        <td>
                                                            {leave.toDate}
                                                        </td>


                                                        <td>
                                                            {leave.reason}
                                                        </td>


                                                        <td>

                                                            <span
                                                                className={`badge ${
                                                                    leave.status ===
                                                                    "APPROVED"
                                                                        ? "bg-success"
                                                                        : leave.status ===
                                                                          "REJECTED"
                                                                        ? "bg-danger"
                                                                        : "bg-warning text-dark"
                                                                }`}
                                                            >

                                                                {leave.status}

                                                            </span>

                                                        </td>


                                                        <td>

                                                            {leave.status ===
                                                                "PENDING" && (

                                                                <>

                                                                    <button
                                                                        className="btn btn-success btn-sm me-2"
                                                                        onClick={() =>
                                                                            approveLeave(
                                                                                leave.id
                                                                            )
                                                                        }
                                                                    >
                                                                        ✓ Approve
                                                                    </button>


                                                                    <button
                                                                        className="btn btn-danger btn-sm"
                                                                        onClick={() =>
                                                                            rejectLeave(
                                                                                leave.id
                                                                            )
                                                                        }
                                                                    >
                                                                        ✕ Reject
                                                                    </button>

                                                                </>

                                                            )}

                                                        </td>

                                                    </tr>

                                                )
                                            )

                                        ) : (

                                            <tr>

                                                <td
                                                    colSpan="8"
                                                    className="text-center py-4"
                                                >
                                                    No Leave Requests Found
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
                                Total Leave Requests : {leaves.length}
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

export default LeaveList;