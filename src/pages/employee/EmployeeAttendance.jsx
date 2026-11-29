import React, { useCallback, useEffect, useState } from "react";
import API from "../../services/api";
import EmployeeSidebar from "../../components/EmployeeSidebar";
import Navbar from "../../components/Navbar";

function EmployeeAttendance() {

    const employeeId = localStorage.getItem("employeeId");

    const [attendance, setAttendance] = useState([]);
    const [todayAttendance, setTodayAttendance] = useState(null);


    // =====================================================
    // LOAD ATTENDANCE HISTORY
    // =====================================================

    const loadAttendance = useCallback(async () => {

        try {

            const response = await API.get(
                `/employee/attendance/history/${employeeId}`
            );

            setAttendance(response.data);

        } catch (error) {

            console.error(error);

        }

    }, [employeeId]);


    // =====================================================
    // LOAD TODAY'S ATTENDANCE
    // =====================================================

    const loadTodayAttendance = useCallback(async () => {

        try {

            const response = await API.get(
                `/employee/attendance/today/${employeeId}`
            );

            setTodayAttendance(response.data);

        } catch (error) {

            // 404 means employee has not checked in today
            if (error.response?.status === 404) {

                setTodayAttendance(null);

            } else {

                console.error(error);

            }

        }

    }, [employeeId]);


    // =====================================================
    // LOAD DATA
    // =====================================================

    const loadAllAttendanceData = useCallback(async () => {

        await Promise.all([
            loadAttendance(),
            loadTodayAttendance()
        ]);

    }, [
        loadAttendance,
        loadTodayAttendance
    ]);


    // =====================================================
    // LOAD WHEN PAGE OPENS
    // =====================================================

    useEffect(() => {

        loadAllAttendanceData();

    }, [loadAllAttendanceData]);


    // =====================================================
    // CHECK IN
    // =====================================================

    const checkIn = async () => {

        try {

            await API.post(
                `/employee/attendance/checkin/${employeeId}`
            );

            alert("Check In Successful");

            await loadAllAttendanceData();

        } catch (error) {

            console.error(error);

            const message =
                error.response?.data?.message ||
                error.response?.data ||
                "Check In Failed";

            alert(message);

        }

    };


    // =====================================================
    // CHECK OUT
    // =====================================================

    const checkOut = async () => {

        try {

            await API.post(
                `/employee/attendance/checkout/${employeeId}`
            );

            alert("Check Out Successful");

            await loadAllAttendanceData();

        } catch (error) {

            console.error(error);

            const message =
                error.response?.data?.message ||
                error.response?.data ||
                "Check Out Failed";

            alert(message);

        }

    };



    return (

        <>
            <Navbar />

            <div className="d-flex">

                <EmployeeSidebar />

                <div className="container-fluid p-4">


                    {/* =================================================
                        ATTENDANCE HEADER
                    ================================================= */}

                    <div className="card shadow-lg border-0 mb-4">

                        <div
                            className="card-header text-white"
                            style={{
                                background:
                                    "linear-gradient(90deg,#0d6efd,#6610f2)"
                            }}
                        >

                            <h3 className="mb-0">
                                📅 Attendance Management
                            </h3>

                            <small>
                                Manage today's attendance and view attendance history.
                            </small>

                        </div>

                    </div>


                    {/* =================================================
                        TODAY'S ATTENDANCE
                    ================================================= */}

                    <div className="card shadow-lg border-0 mb-4">

                        <div className="card-header bg-primary text-white">

                            <h4 className="mb-0">
                                🕒 Today's Attendance
                            </h4>

                        </div>


                        <div className="card-body p-4">


                            {/* =================================================
                                CHECK IN / CHECK OUT BUTTONS
                            ================================================= */}

                            <div className="row mb-4">

                                <div className="col-md-6">

                                    <button
                                        className="btn btn-success btn-lg w-100"
                                        onClick={checkIn}
                                        disabled={
                                            todayAttendance !== null
                                        }
                                    >
                                        ✅ Check In
                                    </button>

                                </div>


                                <div className="col-md-6">

                                    <button
                                        className="btn btn-danger btn-lg w-100"
                                        onClick={checkOut}
                                        disabled={
                                            todayAttendance === null ||
                                            todayAttendance.checkOut !== null
                                        }
                                    >
                                        🚪 Check Out
                                    </button>

                                </div>

                            </div>


                            {/* =================================================
                                TODAY RECORD
                            ================================================= */}

                            {todayAttendance ? (

                                <div className="table-responsive">

                                    <table className="table table-bordered table-hover align-middle">

                                        <thead className="table-dark">

                                            <tr>

                                                <th>
                                                    Date
                                                </th>

                                                <th>
                                                    Check In
                                                </th>

                                                <th>
                                                    Check Out
                                                </th>

                                                <th>
                                                    Status
                                                </th>

                                            </tr>

                                        </thead>


                                        <tbody>

                                            <tr>

                                                <td>
                                                    {todayAttendance.attendanceDate}
                                                </td>

                                                <td>
                                                    {todayAttendance.checkIn || "-"}
                                                </td>

                                                <td>
                                                    {todayAttendance.checkOut || "-"}
                                                </td>

                                                <td>

                                                    <span className="badge bg-success">

                                                        {todayAttendance.status}

                                                    </span>

                                                </td>

                                            </tr>

                                        </tbody>

                                    </table>

                                </div>

                            ) : (

                                <div className="alert alert-warning text-center mb-0">

                                    📌 You have not checked in today.

                                </div>

                            )}

                        </div>

                    </div>


                    {/* =================================================
                        ATTENDANCE HISTORY
                    ================================================= */}

                    <div className="card shadow-lg border-0">

                        <div className="card-header bg-primary text-white">

                            <h4 className="mb-0">
                                📋 Attendance History
                            </h4>

                        </div>


                        <div className="card-body">

                            <div className="table-responsive">

                                <table className="table table-hover align-middle">

                                    <thead className="table-dark">

                                        <tr>

                                            <th>
                                                #
                                            </th>

                                            <th>
                                                Date
                                            </th>

                                            <th>
                                                Check In
                                            </th>

                                            <th>
                                                Check Out
                                            </th>

                                            <th>
                                                Status
                                            </th>

                                        </tr>

                                    </thead>


                                    <tbody>

                                        {attendance.length > 0 ? (

                                            attendance.map(
                                                (att, index) => (

                                                    <tr key={att.id}>

                                                        <td>
                                                            {index + 1}
                                                        </td>

                                                        <td>
                                                            {att.attendanceDate}
                                                        </td>

                                                        <td>
                                                            {att.checkIn || "-"}
                                                        </td>

                                                        <td>
                                                            {att.checkOut || "-"}
                                                        </td>

                                                        <td>

                                                            <span
                                                                className={
                                                                    `badge ${
                                                                        att.status ===
                                                                        "Present"
                                                                            ? "bg-success"
                                                                            : "bg-danger"
                                                                    }`
                                                                }
                                                            >

                                                                {att.status}

                                                            </span>

                                                        </td>

                                                    </tr>

                                                )
                                            )

                                        ) : (

                                            <tr>

                                                <td
                                                    colSpan="5"
                                                    className="text-center text-muted py-4"
                                                >

                                                    No Attendance Records Found

                                                </td>

                                            </tr>

                                        )}

                                    </tbody>

                                </table>

                            </div>


                            <hr className="mt-4" />


                            {/* =================================================
                                BOTTOM SECTION
                            ================================================= */}

                            <div className="d-flex justify-content-between align-items-center">

                                <h6 className="text-muted mb-0">

                                    Total Attendance Records :
                                    {" "}
                                    {attendance.length}

                                </h6>


                                <button
                                    type="button"
                                    className="btn btn-outline-primary btn-lg"
                                    onClick={
                                        loadAllAttendanceData
                                    }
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

export default EmployeeAttendance;