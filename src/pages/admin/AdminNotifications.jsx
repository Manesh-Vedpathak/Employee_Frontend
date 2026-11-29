import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../../services/api";
import Navbar from "../../components/Navbar";
import AdminSidebar from "../../components/AdminSidebar";

function AdminNotifications() {

    const [notifications, setNotifications] = useState([]);
    const [keyword, setKeyword] = useState("");

    const [currentPage, setCurrentPage] = useState(1);
    const recordsPerPage = 5;

    useEffect(() => {
        loadNotifications();
    }, []);

    const loadNotifications = async () => {

        try {

            const res = await API.get("/admin/notifications");

            setNotifications(res.data);

        } catch (err) {

            console.error(err);
            alert("Failed to load notifications");

        }

    };

    const searchNotification = () => {

        if (keyword.trim() === "") {

            loadNotifications();

            return;
        }

        const filtered = notifications.filter((n) =>
            n.title.toLowerCase().includes(keyword.toLowerCase()) ||
            n.message.toLowerCase().includes(keyword.toLowerCase())
        );

        setNotifications(filtered);
        setCurrentPage(1);

    };

    const resetSearch = () => {

        setKeyword("");

        loadNotifications();

    };

    const deleteNotification = async (id) => {

        if (!window.confirm("Delete this notification?")) return;

        try {

            await API.delete(`/admin/notifications/${id}`);

            loadNotifications();

        } catch (err) {

            console.error(err);
            alert("Delete failed");

        }

    };

    // Pagination
    const lastIndex =
        currentPage * recordsPerPage;

    const firstIndex =
        lastIndex - recordsPerPage;

    const currentNotifications =
        notifications.slice(firstIndex, lastIndex);

    const totalPages =
        Math.ceil(
            notifications.length / recordsPerPage
        );


    return (

        <>
            <Navbar />

            <div className="d-flex">

                <AdminSidebar />

                <div className="container-fluid p-4">


                    {/* =========================================
                        NOTIFICATION MANAGEMENT HEADER
                    ========================================= */}

                    <div className="card shadow border-0 mb-4">

                        <div className="card-body">

                            <h2 className="mb-1">
                                🔔 Notification Management
                            </h2>

                            <p className="text-muted mb-0">
                                Manage, send and delete employee notifications.
                            </p>

                        </div>

                    </div>


                    {/* =========================================
                        SUMMARY CARDS
                    ========================================= */}

                    <div className="row mb-4">

                        <div className="col-md-4">

                            <div className="card bg-primary text-white shadow">

                                <div className="card-body text-center">

                                    <h6>
                                        Total Notifications
                                    </h6>

                                    <h2>
                                        {notifications.length}
                                    </h2>

                                </div>

                            </div>

                        </div>


                        <div className="col-md-4">

                            <div className="card bg-success text-white shadow">

                                <div className="card-body text-center">

                                    <h6>
                                        Sent To All Employees
                                    </h6>

                                    <h2>
                                        {
                                            notifications.filter(
                                                n => !n.employee
                                            ).length
                                        }
                                    </h2>

                                </div>

                            </div>

                        </div>


                        <div className="col-md-4">

                            <div className="card bg-warning text-dark shadow">

                                <div className="card-body text-center">

                                    <h6>
                                        Personal Notifications
                                    </h6>

                                    <h2>
                                        {
                                            notifications.filter(
                                                n => n.employee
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

                            <div className="row align-items-center">

                                <div className="col-md-5">

                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="🔍 Search Notification..."
                                        value={keyword}
                                        onChange={(e) =>
                                            setKeyword(
                                                e.target.value
                                            )
                                        }
                                    />

                                </div>


                                <div className="col-md-7">

                                    <button
                                        className="btn btn-primary me-2"
                                        onClick={
                                            searchNotification
                                        }
                                    >
                                        🔍 Search
                                    </button>


                                    <button
                                        className="btn btn-secondary me-2"
                                        onClick={
                                            resetSearch
                                        }
                                    >
                                        🔄 Reset
                                    </button>


                                    <Link
                                        to="/admin/notifications/add"
                                        className="btn btn-success"
                                    >
                                        ➕ Send Notification
                                    </Link>

                                </div>

                            </div>

                        </div>

                    </div>


                    {/* =========================================
                        NOTIFICATION TABLE
                    ========================================= */}

                    <div className="card shadow">

                        <div className="card-header bg-primary text-white">

                            <h4 className="mb-0">
                                Notification Records
                            </h4>

                        </div>


                        <div className="card-body">

                            <div className="table-responsive">

                                <table className="table table-hover align-middle">

                                    <thead className="table-dark">

                                        <tr>

                                            <th>#</th>
                                            <th>Title</th>
                                            <th>Message</th>
                                            <th>Recipient</th>
                                            <th>Date</th>
                                            <th>Action</th>

                                        </tr>

                                    </thead>


                                    <tbody>

                                        {currentNotifications.length > 0 ? (

                                            currentNotifications.map(
                                                (n, index) => (

                                                    <tr key={n.id}>

                                                        <td>
                                                            {
                                                                firstIndex +
                                                                index +
                                                                1
                                                            }
                                                        </td>


                                                        <td>

                                                            <strong>
                                                                {n.title}
                                                            </strong>

                                                        </td>


                                                        <td>
                                                            {n.message}
                                                        </td>


                                                        <td>

                                                            <span
                                                                className={`badge ${
                                                                    n.employee
                                                                        ? "bg-info"
                                                                        : "bg-success"
                                                                }`}
                                                            >

                                                                {n.employee
                                                                    ? `${n.employee.firstName} ${n.employee.lastName}`
                                                                    : "All Employees"}

                                                            </span>

                                                        </td>


                                                        <td>
                                                            {n.createdAt}
                                                        </td>


                                                        <td>

                                                            <button
                                                                className="btn btn-danger btn-sm"
                                                                onClick={() =>
                                                                    deleteNotification(
                                                                        n.id
                                                                    )
                                                                }
                                                            >
                                                                🗑 Delete
                                                            </button>

                                                        </td>

                                                    </tr>

                                                )

                                            )

                                        ) : (

                                            <tr>

                                                <td
                                                    colSpan="6"
                                                    className="text-center py-4"
                                                >
                                                    No Notifications Found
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
                                Total Notifications :{" "}
                                {notifications.length}
                            </strong>

                        </div>


                        <div>

                            <button
                                className="btn btn-outline-primary me-2"
                                disabled={
                                    currentPage === 1
                                }
                                onClick={() =>
                                    setCurrentPage(
                                        currentPage - 1
                                    )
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
                                    currentPage ===
                                        totalPages ||
                                    totalPages === 0
                                }
                                onClick={() =>
                                    setCurrentPage(
                                        currentPage + 1
                                    )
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

export default AdminNotifications;