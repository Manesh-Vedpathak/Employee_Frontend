import React, { useCallback, useEffect, useState } from "react";
import API from "../../services/api";
import Navbar from "../../components/Navbar";
import EmployeeSidebar from "../../components/EmployeeSidebar";

function EmployeeNotifications() {

    const [notifications, setNotifications] = useState([]);

    const employeeId = localStorage.getItem("employeeId");


    // =====================================================
    // LOAD NOTIFICATIONS
    // =====================================================

    const loadNotifications = useCallback(async () => {

        try {

            const res = await API.get(
                `/employee/notifications/${employeeId}`
            );

            setNotifications(res.data);

        } catch (err) {

            console.error(err);

            alert("Failed to load notifications.");

        }

    }, [employeeId]);


    // =====================================================
    // LOAD WHEN PAGE OPENS
    // =====================================================

    useEffect(() => {

        loadNotifications();

    }, [loadNotifications]);


    // =====================================================
    // MARK NOTIFICATION AS READ
    // =====================================================

    const markAsRead = async (id) => {

        try {

            await API.put(
                `/employee/notifications/read/${id}`
            );

            // Reload notifications after update
            await loadNotifications();

        } catch (err) {

            console.error(err);

            alert("Failed to mark notification as read.");

        }

    };


    return (
        <>
            <Navbar />

            <div className="d-flex">

                <EmployeeSidebar />

                <div className="container-fluid p-4">


                    {/* =================================================
                        NOTIFICATION CENTER
                    ================================================= */}

                    <div className="card shadow-lg border-0">


                        {/* HEADER */}

                        <div
                            className="card-header text-white"
                            style={{
                                background:
                                    "linear-gradient(90deg,#0d6efd,#6610f2)"
                            }}
                        >

                            <h3 className="mb-0">
                                🔔 Notification Center
                            </h3>

                            <small>
                                Manage and read your notifications.
                            </small>

                        </div>


                        <div className="card-body p-4">


                            {/* =================================================
                                SUMMARY CARDS
                            ================================================= */}

                            <div className="row mb-4">


                                {/* TOTAL */}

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


                                {/* READ */}

                                <div className="col-md-4">

                                    <div className="card bg-success text-white shadow">

                                        <div className="card-body text-center">

                                            <h6>
                                                Read
                                            </h6>

                                            <h2>
                                                {
                                                    notifications.filter(
                                                        n =>
                                                            n.notificationRead === true
                                                    ).length
                                                }
                                            </h2>

                                        </div>

                                    </div>

                                </div>


                                {/* UNREAD */}

                                <div className="col-md-4">

                                    <div className="card bg-warning text-dark shadow">

                                        <div className="card-body text-center">

                                            <h6>
                                                Unread
                                            </h6>

                                            <h2>
                                                {
                                                    notifications.filter(
                                                        n =>
                                                            n.notificationRead !== true
                                                    ).length
                                                }
                                            </h2>

                                        </div>

                                    </div>

                                </div>

                            </div>


                            {/* =================================================
                                NOTIFICATION TABLE
                            ================================================= */}

                            <div className="table-responsive">

                                <table className="table table-hover align-middle">

                                    <thead className="table-dark">

                                        <tr>

                                            <th>#</th>

                                            <th>
                                                Title
                                            </th>

                                            <th>
                                                Message
                                            </th>

                                            <th>
                                                Date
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

                                        {notifications.length > 0 ? (

                                            notifications.map(
                                                (n, index) => (

                                                    <tr key={n.id}>

                                                        <td>
                                                            {index + 1}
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

                                                            {n.createdAt
                                                                ? new Date(
                                                                    n.createdAt
                                                                ).toLocaleString()
                                                                : "-"
                                                            }

                                                        </td>


                                                        {/* STATUS */}

                                                        <td>

                                                            {n.notificationRead === true ? (

                                                                <span className="badge bg-success">

                                                                    ✅ Read

                                                                </span>

                                                            ) : (

                                                                <span className="badge bg-warning text-dark">

                                                                    📩 Unread

                                                                </span>

                                                            )}

                                                        </td>


                                                        {/* ACTION */}

                                                        <td>

                                                            {n.notificationRead !== true ? (

                                                                <button
                                                                    className="btn btn-primary btn-sm"
                                                                    onClick={() =>
                                                                        markAsRead(
                                                                            n.id
                                                                        )
                                                                    }
                                                                >

                                                                    ✔ Mark as Read

                                                                </button>

                                                            ) : (

                                                                <span className="text-success fw-bold">

                                                                    Completed

                                                                </span>

                                                            )}

                                                        </td>

                                                    </tr>

                                                )
                                            )

                                        ) : (

                                            <tr>

                                                <td
                                                    colSpan="6"
                                                    className="text-center text-muted"
                                                >

                                                    No Notifications Available

                                                </td>

                                            </tr>

                                        )}

                                    </tbody>

                                </table>

                            </div>


                            <hr className="mt-4" />


                            {/* =================================================
                                BOTTOM ACTIONS
                            ================================================= */}

                            <div className="d-flex justify-content-between align-items-center">

                                <h6 className="text-muted mb-0">

                                    Total Notifications :{" "}
                                    {notifications.length}

                                </h6>


                                <button
                                    type="button"
                                    className="btn btn-outline-primary btn-lg"
                                    onClick={loadNotifications}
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

export default EmployeeNotifications;