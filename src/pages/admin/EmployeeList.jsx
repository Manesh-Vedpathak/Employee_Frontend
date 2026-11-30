import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import API from "../../services/api";
import Navbar from "../../components/Navbar";
import AdminSidebar from "../../components/AdminSidebar";

// ==========================================
// EMPLOYEE PHOTO
// ==========================================

function EmployeePhoto({ employee }) {

    const [imageError, setImageError] = useState(false);

    const photoUrl =
        typeof employee.photo === "string" &&
        /^https?:\/\//i.test(employee.photo)
            ? employee.photo
            : null;

    const initials = (
        `${employee.firstName || ""} ${employee.lastName || ""}`
    )
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .map(name => name.charAt(0))
        .join("")
        .substring(0, 2)
        .toUpperCase();

    if (!photoUrl || imageError) {

        return (
            <div
                title={`${employee.firstName || ""} ${employee.lastName || ""}`}
                className="rounded-circle d-flex justify-content-center align-items-center"
                style={{
                    width: "55px",
                    height: "55px",
                    background: "#e3f2fd",
                    color: "#1565c0",
                    fontWeight: "700",
                    fontSize: "17px",
                    border: "2px solid #0d6efd",
                    flexShrink: 0
                }}
            >
                {initials || "EM"}
            </div>
        );
    }

    return (
        <img
            key={photoUrl}
            src={photoUrl}
            alt={`${employee.firstName || ""} ${employee.lastName || ""}`}
            width="55"
            height="55"
            loading="lazy"
            onError={() => setImageError(true)}
            style={{
                width: "55px",
                height: "55px",
                borderRadius: "50%",
                objectFit: "cover",
                objectPosition: "center",
                border: "2px solid #0d6efd",
                background: "#f1f5f9",
                flexShrink: 0
            }}
        />
    );
}

// ==========================================
// EMPLOYEE LIST
// ==========================================

function EmployeeList() {

    const [keyword, setKeyword] = useState("");

    const [employees, setEmployees] = useState([]);

    const [currentPage, setCurrentPage] = useState(1);

    const [loading, setLoading] = useState(false);

    const recordsPerPage = 5;

    // ==========================================
    // LOAD EMPLOYEES
    // ==========================================

    useEffect(() => {
        loadEmployees();
    }, []);

    const loadEmployees = async () => {

        try {

            setLoading(true);

            const response = await API.get("/admin/employees");

            setEmployees(response.data || []);

            setCurrentPage(1);

        } catch (error) {

            console.error("Employee loading error:", error);

        } finally {

            setLoading(false);

        }
    };

    // ==========================================
    // DELETE EMPLOYEE
    // ==========================================

    const deleteEmployee = async (id) => {

        if (!window.confirm("Delete this employee?")) {
            return;
        }

        try {

            await API.delete(`/admin/employees/${id}`);

            alert("Employee deleted successfully.");

            await loadEmployees();

        } catch (error) {

            console.error("Employee deletion error:", error);

            alert(
                error.response?.data?.message ||
                "Unable to delete employee."
            );
        }
    };

    // ==========================================
    // SEARCH EMPLOYEE
    // ==========================================

    const searchEmployee = async () => {

        if (!keyword.trim()) {

            await loadEmployees();

            return;
        }

        try {

            setLoading(true);

            const response = await API.get(
                `/admin/employees/search?keyword=${encodeURIComponent(keyword.trim())}`
            );

            setEmployees(response.data || []);

            setCurrentPage(1);

        } catch (error) {

            console.error("Employee search error:", error);

        } finally {

            setLoading(false);

        }
    };

    // ==========================================
    // RESET SEARCH
    // ==========================================

    const resetSearch = () => {

        setKeyword("");

        loadEmployees();

    };

    // ==========================================
    // PAGINATION
    // ==========================================

    const totalPages = Math.ceil(
        employees.length / recordsPerPage
    );

    const firstIndex =
        (currentPage - 1) * recordsPerPage;

    const currentEmployees = employees.slice(
        firstIndex,
        firstIndex + recordsPerPage
    );

    // ==========================================
    // UI
    // ==========================================

    return (
        <>
            <Navbar />

            <div className="d-flex">

                <AdminSidebar />

                <div className="container-fluid p-4">

                    <div className="card shadow border-0 mb-4">
                        <div className="card-body">

                            <h2 className="mb-1">
                                👨‍💼 Employee Management
                            </h2>

                            <p className="text-muted mb-0">
                                Manage and view all employees in the organization.
                            </p>

                        </div>
                    </div>

                    {/* SEARCH */}

                    <div className="card shadow-sm mb-4">
                        <div className="card-body">

                            <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">

                                <div className="d-flex flex-wrap gap-2 flex-grow-1">

                                    <input
                                        type="text"
                                        className="form-control"
                                        style={{ maxWidth: "400px" }}
                                        placeholder="🔍 Search Employee..."
                                        value={keyword}
                                        onChange={e => setKeyword(e.target.value)}
                                        onKeyDown={e => {
                                            if (e.key === "Enter") {
                                                searchEmployee();
                                            }
                                        }}
                                    />

                                    <button
                                        className="btn btn-primary"
                                        onClick={searchEmployee}
                                        disabled={loading}
                                    >
                                        Search
                                    </button>

                                    <button
                                        className="btn btn-secondary"
                                        onClick={resetSearch}
                                        disabled={loading}
                                    >
                                        Reset
                                    </button>

                                </div>

                                <Link
                                    to="/admin/employees/add"
                                    className="btn btn-success"
                                >
                                    ➕ Add Employee
                                </Link>

                            </div>
                        </div>
                    </div>

                    {/* EMPLOYEE TABLE */}

                    <div className="card shadow">
                        <div className="card-body">

                            <div className="table-responsive">

                                <table className="table table-hover align-middle">

                                    <thead className="table-dark">
                                        <tr>
                                            <th>#</th>
                                            <th>Photo</th>
                                            <th>Code</th>
                                            <th>Name</th>
                                            <th>Email</th>
                                            <th>Phone</th>
                                            <th>Department</th>
                                            <th>Designation</th>
                                            <th>Status</th>
                                            <th>Action</th>
                                        </tr>
                                    </thead>

                                    <tbody>

                                        {loading ? (

                                            <tr>
                                                <td colSpan="10" className="text-center p-4">
                                                    <div className="spinner-border text-primary"></div>
                                                    <p className="mt-2 mb-0">Loading employees...</p>
                                                </td>
                                            </tr>

                                        ) : currentEmployees.length > 0 ? (

                                            currentEmployees.map((emp, index) => (

                                                <tr key={emp.id}>

                                                    <td>{firstIndex + index + 1}</td>

                                                    <td>
                                                        <EmployeePhoto employee={emp} />
                                                    </td>

                                                    <td>
                                                        <strong>{emp.employeeCode}</strong>
                                                    </td>

                                                    <td>
                                                        {emp.firstName} {emp.lastName}
                                                    </td>

                                                    <td>{emp.email}</td>

                                                    <td>{emp.phone}</td>

                                                    <td>
                                                        <span className="badge bg-info">
                                                            {emp.department?.departmentName || "N/A"}
                                                        </span>
                                                    </td>

                                                    <td>
                                                        <span className="badge bg-secondary">
                                                            {emp.designation?.designationName || "N/A"}
                                                        </span>
                                                    </td>

                                                    <td>
                                                        <span
                                                            className={`badge ${
                                                                emp.status === "ACTIVE"
                                                                    ? "bg-success"
                                                                    : "bg-danger"
                                                            }`}
                                                        >
                                                            {emp.status || "N/A"}
                                                        </span>
                                                    </td>

                                                    <td>
                                                        <div className="d-flex gap-2">

                                                            <Link
                                                                to={`/admin/employees/edit/${emp.id}`}
                                                                className="btn btn-warning btn-sm"
                                                            >
                                                                ✏ Edit
                                                            </Link>

                                                            <button
                                                                className="btn btn-danger btn-sm"
                                                                onClick={() => deleteEmployee(emp.id)}
                                                            >
                                                                🗑 Delete
                                                            </button>

                                                        </div>
                                                    </td>

                                                </tr>

                                            ))

                                        ) : (

                                            <tr>
                                                <td colSpan="10" className="text-center p-4">
                                                    No Employees Found
                                                </td>
                                            </tr>

                                        )}

                                    </tbody>

                                </table>

                            </div>
                        </div>
                    </div>

                    {/* PAGINATION */}

                    <div className="d-flex justify-content-between align-items-center mt-4 flex-wrap gap-2">

                        <strong>
                            Total Employees: {employees.length}
                        </strong>

                        <div>

                            <button
                                className="btn btn-outline-primary me-2"
                                disabled={currentPage === 1 || loading}
                                onClick={() => setCurrentPage(prev => prev - 1)}
                            >
                                ⬅ Previous
                            </button>

                            <span className="fw-bold">
                                Page {totalPages === 0 ? 0 : currentPage} of {totalPages}
                            </span>

                            <button
                                className="btn btn-outline-primary ms-2"
                                disabled={currentPage >= totalPages || loading}
                                onClick={() => setCurrentPage(prev => prev + 1)}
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

export default EmployeeList;