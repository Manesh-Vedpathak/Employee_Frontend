import React, { useCallback, useEffect, useState } from "react";
import API from "../../services/api";
import EmployeeSidebar from "../../components/EmployeeSidebar";
import Navbar from "../../components/Navbar";

function MyLeaves() {

    const employeeId = localStorage.getItem("employeeId");

    const [leaves, setLeaves] = useState([]);

    // Load leave history
    const loadLeaves = useCallback(async () => {

        try {

            const response = await API.get(
                `/employee/leaves/${employeeId}`
            );

            setLeaves(response.data);

        } catch (error) {

            console.error(error);
            alert("Failed to load leave history.");

        }

    }, [employeeId]);


    // Load leaves when page opens
    useEffect(() => {

        loadLeaves();

    }, [loadLeaves]);


    // Status badge
    const getStatusBadge = (status) => {

        if (status === "APPROVED") {

            return (
                <span className="badge bg-success">
                    APPROVED
                </span>
            );

        }

        if (status === "REJECTED") {

            return (
                <span className="badge bg-danger">
                    REJECTED
                </span>
            );

        }

        return (
            <span className="badge bg-warning text-dark">
                PENDING
            </span>
        );
    };


    return (
        <>
            <Navbar />

            <div className="d-flex">

                <EmployeeSidebar />

                <div className="container-fluid p-4">

                    {/* Leave History */}

                    <div className="card shadow-lg border-0">

                        {/* Header */}

                        <div
                            className="card-header text-white"
                            style={{
                                background:
                                    "linear-gradient(90deg,#0d6efd,#6610f2)"
                            }}
                        >

                            <h3 className="mb-0">
                                📝 Leave History
                            </h3>

                            <small>
                                Track all your submitted leave requests.
                            </small>

                        </div>


                        <div className="card-body p-4">


                            {/* Summary Cards */}

                            <div className="row mb-4">

                                {/* Total */}

                                <div className="col-md-4">

                                    <div className="card bg-primary text-white shadow">

                                        <div className="card-body text-center">

                                            <h6>
                                                Total Leave Requests
                                            </h6>

                                            <h2>
                                                {leaves.length}
                                            </h2>

                                        </div>

                                    </div>

                                </div>


                                {/* Approved */}

                                <div className="col-md-4">

                                    <div className="card bg-success text-white shadow">

                                        <div className="card-body text-center">

                                            <h6>
                                                Approved
                                            </h6>

                                            <h2>
                                                {
                                                    leaves.filter(
                                                        (l) =>
                                                            l.status === "APPROVED"
                                                    ).length
                                                }
                                            </h2>

                                        </div>

                                    </div>

                                </div>


                                {/* Pending */}

                                <div className="col-md-4">

                                    <div className="card bg-warning text-dark shadow">

                                        <div className="card-body text-center">

                                            <h6>
                                                Pending
                                            </h6>

                                            <h2>
                                                {
                                                    leaves.filter(
                                                        (l) =>
                                                            l.status === "PENDING"
                                                    ).length
                                                }
                                            </h2>

                                        </div>

                                    </div>

                                </div>

                            </div>


                            {/* Leave Table */}

                            <div className="table-responsive">

                                <table className="table table-hover align-middle">

                                    <thead className="table-dark">

                                        <tr>

                                            <th>#</th>

                                            <th>
                                                Leave Type
                                            </th>

                                            <th>
                                                From Date
                                            </th>

                                            <th>
                                                To Date
                                            </th>

                                            <th>
                                                Reason
                                            </th>

                                            <th>
                                                Status
                                            </th>

                                        </tr>

                                    </thead>


                                    <tbody>

                                        {leaves.length > 0 ? (

                                            leaves.map((leave, index) => (

                                                <tr key={leave.id}>

                                                    <td>
                                                        {index + 1}
                                                    </td>


                                                    <td>

                                                        <strong>
                                                            {leave.leaveType}
                                                        </strong>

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

                                                        {getStatusBadge(
                                                            leave.status
                                                        )}

                                                    </td>

                                                </tr>

                                            ))

                                        ) : (

                                            <tr>

                                                <td
                                                    colSpan="6"
                                                    className="text-center text-muted"
                                                >
                                                    No Leave Requests Found
                                                </td>

                                            </tr>

                                        )}

                                    </tbody>

                                </table>

                            </div>


                            <hr className="mt-4" />


                            {/* Bottom Actions */}

                            <div className="d-flex justify-content-between align-items-center">

                                <h6 className="text-muted mb-0">

                                    Total Leave Requests :{" "}
                                    {leaves.length}

                                </h6>


                                <button
                                    type="button"
                                    className="btn btn-outline-primary btn-lg"
                                    onClick={loadLeaves}
                                >

                                    🔄 Refresh

                                </button>

                            </div>


                        </div>

                    </div>

                </div>

            </div>
        </>
    );
}

export default MyLeaves;