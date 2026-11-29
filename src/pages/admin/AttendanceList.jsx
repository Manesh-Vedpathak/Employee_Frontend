import React, { useEffect, useState } from "react";
import API from "../../services/api";
import AdminSidebar from "../../components/AdminSidebar";
import Navbar from "../../components/Navbar";

function AttendanceList() {

    const [attendance, setAttendance] = useState([]);

    const [totalEmployees, setTotalEmployees] = useState(0);
    const [todayPresent, setTodayPresent] = useState(0);
    const [todayAbsent, setTodayAbsent] = useState(0);

    const [keyword, setKeyword] = useState("");

    // Pagination
    const [currentPage, setCurrentPage] = useState(1);
    const recordsPerPage = 5;


    // =====================================================
    // LOAD DATA
    // =====================================================

    useEffect(() => {

        loadAttendance();

    }, []);


    const loadAttendance = async () => {

        try {

            // =============================================
            // GET ALL EMPLOYEES
            // =============================================

            const employeeResponse =
                await API.get("/admin/employees");


            // =============================================
            // GET ALL ATTENDANCE
            // =============================================

            const attendanceResponse =
                await API.get("/admin/attendance");


            const employeeData =
                employeeResponse.data;


            const attendanceData =
                attendanceResponse.data;


            // =============================================
            // ACTIVE EMPLOYEES
            // =============================================

            const activeEmployees =
                employeeData.filter(
                    employee =>
                        employee.status?.toUpperCase() ===
                        "ACTIVE"
                );


            // =============================================
            // TOTAL EMPLOYEES
            // =============================================

            setTotalEmployees(
                activeEmployees.length
            );


            // =============================================
            // TODAY'S DATE
            // =============================================

            const today =
                new Date();


            const year =
                today.getFullYear();


            const month =
                String(
                    today.getMonth() + 1
                ).padStart(2, "0");


            const day =
                String(
                    today.getDate()
                ).padStart(2, "0");


            const todayDate =
                `${year}-${month}-${day}`;


            console.log(
                "Today:",
                todayDate
            );


            // =============================================
            // FILTER TODAY'S ATTENDANCE
            // =============================================

            const todayAttendance =
                attendanceData.filter(
                    attendance =>
                        attendance.attendanceDate ===
                        todayDate
                );


            console.log(
                "Today's Attendance:",
                todayAttendance
            );


            // =============================================
            // CREATE TODAY'S EMPLOYEE ATTENDANCE LIST
            // =============================================

            const todayEmployeeAttendance =
                activeEmployees.map(
                    employee => {

                        const attendanceRecord =
                            todayAttendance.find(
                                attendance =>
                                    attendance.employee?.id ===
                                    employee.id
                            );


                        // =================================
                        // EMPLOYEE CHECKED IN
                        // =================================

                        if (attendanceRecord) {

                            return attendanceRecord;

                        }


                        // =================================
                        // EMPLOYEE DID NOT CHECK IN
                        // =================================

                        return {

                            id:
                                `absent-${employee.id}`,

                            attendanceDate:
                                todayDate,

                            checkIn:
                                null,

                            checkOut:
                                null,

                            status:
                                "Absent",

                            employee:
                                employee

                        };

                    }
                );


            // =============================================
            // PRESENT COUNT
            // =============================================

            const presentCount =
                todayEmployeeAttendance.filter(
                    attendance =>
                        attendance.status
                            ?.toUpperCase() ===
                        "PRESENT"
                ).length;


            // =============================================
            // ABSENT COUNT
            // =============================================

            const absentCount =
                todayEmployeeAttendance.filter(
                    attendance =>
                        attendance.status
                            ?.toUpperCase() ===
                        "ABSENT"
                ).length;


            setTodayPresent(
                presentCount
            );


            setTodayAbsent(
                absentCount
            );


            // =============================================
            // SET TODAY'S TABLE DATA
            // =============================================

            setAttendance(
                todayEmployeeAttendance
            );


            setCurrentPage(1);


        } catch (error) {

            console.error(
                "Attendance loading error:",
                error
            );

            alert(
                "Failed to load attendance."
            );

        }

    };


    // =====================================================
    // SEARCH
    // =====================================================

    const searchAttendance = () => {

        if (keyword.trim() === "") {

            loadAttendance();

            return;

        }


        const searchText =
            keyword.toLowerCase();


        const filtered =
            attendance.filter(
                att =>

                    att.employee?.firstName
                        ?.toLowerCase()
                        .includes(searchText)

                    ||

                    att.employee?.lastName
                        ?.toLowerCase()
                        .includes(searchText)

                    ||

                    att.employee?.employeeCode
                        ?.toLowerCase()
                        .includes(searchText)

            );


        setAttendance(
            filtered
        );


        setCurrentPage(1);

    };


    // =====================================================
    // RESET SEARCH
    // =====================================================

    const resetSearch = () => {

        setKeyword("");

        loadAttendance();

    };


    // =====================================================
    // PAGINATION
    // =====================================================

    const lastIndex =
        currentPage *
        recordsPerPage;


    const firstIndex =
        lastIndex -
        recordsPerPage;


    const currentAttendance =
        attendance.slice(
            firstIndex,
            lastIndex
        );


    const totalPages =
        Math.ceil(
            attendance.length /
            recordsPerPage
        );


    // =====================================================
    // JSX
    // =====================================================

    return (

        <>

            <Navbar />


            <div className="d-flex">

                <AdminSidebar />


                <div className="container-fluid p-4">


                    {/* =========================================
                        HEADER
                    ========================================= */}

                    <div className="card shadow border-0 mb-4">

                        <div className="card-body">

                            <h2 className="mb-1">

                                🕒 Attendance Management

                            </h2>


                            <p className="text-muted mb-0">

                                View today's employee attendance
                                records.

                            </p>

                        </div>

                    </div>


                    {/* =========================================
                        SUMMARY CARDS
                    ========================================= */}

                    <div className="row mb-4">


                        {/* TOTAL EMPLOYEES */}

                        <div className="col-md-4">

                            <div className="card bg-primary text-white shadow">

                                <div className="card-body text-center">

                                    <h6>

                                        Total Employees

                                    </h6>


                                    <h2>

                                        {totalEmployees}

                                    </h2>

                                </div>

                            </div>

                        </div>


                        {/* PRESENT */}

                        <div className="col-md-4">

                            <div className="card bg-success text-white shadow">

                                <div className="card-body text-center">

                                    <h6>

                                        Present Today

                                    </h6>


                                    <h2>

                                        {todayPresent}

                                    </h2>

                                </div>

                            </div>

                        </div>


                        {/* ABSENT */}

                        <div className="col-md-4">

                            <div className="card bg-danger text-white shadow">

                                <div className="card-body text-center">

                                    <h6>

                                        Absent Today

                                    </h6>


                                    <h2>

                                        {todayAbsent}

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

                                        placeholder="🔍 Search Employee Name or Code"

                                        value={keyword}

                                        onChange={(e) =>
                                            setKeyword(
                                                e.target.value
                                            )
                                        }

                                    />

                                </div>


                                <div className="col-md-6">

                                    <button

                                        className="btn btn-primary me-2"

                                        onClick={
                                            searchAttendance
                                        }

                                    >

                                        🔍 Search

                                    </button>


                                    <button

                                        className="btn btn-secondary"

                                        onClick={
                                            resetSearch
                                        }

                                    >

                                        🔄 Reset

                                    </button>

                                </div>

                            </div>

                        </div>

                    </div>


                    {/* =========================================
                        TODAY'S ATTENDANCE TABLE
                    ========================================= */}

                    <div className="card shadow">


                        <div className="card-header bg-primary text-white">

                            <h4 className="mb-0">

                                Today's Attendance Records

                            </h4>

                        </div>


                        <div className="card-body">


                            <div className="table-responsive">


                                <table className="table table-hover align-middle">


                                    <thead className="table-dark">

                                        <tr>

                                            <th>#</th>

                                            <th>
                                                Employee Code
                                            </th>

                                            <th>
                                                Employee Name
                                            </th>

                                            <th>
                                                Department
                                            </th>

                                            <th>
                                                Designation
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


                                        {currentAttendance.length > 0 ? (

                                            currentAttendance.map(
                                                (att, index) => (

                                                    <tr
                                                        key={att.id}
                                                    >


                                                        {/* NUMBER */}

                                                        <td>

                                                            {
                                                                firstIndex +
                                                                index +
                                                                1
                                                            }

                                                        </td>


                                                        {/* EMPLOYEE CODE */}

                                                        <td>

                                                            <strong>

                                                                {
                                                                    att.employee
                                                                        ?.employeeCode
                                                                }

                                                            </strong>

                                                        </td>


                                                        {/* EMPLOYEE NAME */}

                                                        <td>

                                                            {
                                                                att.employee
                                                                    ?.firstName
                                                            }

                                                            {" "}

                                                            {
                                                                att.employee
                                                                    ?.lastName
                                                            }

                                                        </td>


                                                        {/* DEPARTMENT */}

                                                        <td>

                                                            <span className="badge bg-info">

                                                                {
                                                                    att.employee
                                                                        ?.department
                                                                        ?.departmentName
                                                                }

                                                            </span>

                                                        </td>


                                                        {/* DESIGNATION */}

                                                        <td>

                                                            <span className="badge bg-secondary">

                                                                {
                                                                    att.employee
                                                                        ?.designation
                                                                        ?.designationName
                                                                }

                                                            </span>

                                                        </td>


                                                        {/* DATE */}

                                                        <td>

                                                            {
                                                                att.attendanceDate
                                                            }

                                                        </td>


                                                        {/* CHECK IN */}

                                                        <td>

                                                            {
                                                                att.checkIn
                                                                    || "-"
                                                            }

                                                        </td>


                                                        {/* CHECK OUT */}

                                                        <td>

                                                            {
                                                                att.checkOut
                                                                    || "-"
                                                            }

                                                        </td>


                                                        {/* STATUS */}

                                                        <td>


                                                            <span

                                                                className={`badge ${
                                                                    att.status
                                                                        ?.toUpperCase() ===
                                                                    "PRESENT"

                                                                        ? "bg-success"

                                                                        : att.status
                                                                            ?.toUpperCase() ===
                                                                          "ABSENT"

                                                                        ? "bg-danger"

                                                                        : "bg-warning text-dark"
                                                                }`}

                                                            >

                                                                {
                                                                    att.status
                                                                }

                                                            </span>


                                                        </td>


                                                    </tr>

                                                )

                                            )


                                        ) : (

                                            <tr>

                                                <td

                                                    colSpan="9"

                                                    className="text-center py-4"

                                                >

                                                    No Attendance Found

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

                                Today's Records :{" "}

                                {attendance.length}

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

                                Page {currentPage} of{" "}

                                {totalPages}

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

export default AttendanceList;