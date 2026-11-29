import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../../services/api";
import Navbar from "../../components/Navbar";
import AdminSidebar from "../../components/AdminSidebar";

function EmployeeList() {

    const [keyword, setKeyword] = useState("");
    const [employees, setEmployees] = useState([]);

    // Pagination
    const [currentPage, setCurrentPage] = useState(1);
    const recordsPerPage = 5;

    useEffect(() => {
        loadEmployees();
    }, []);

    const loadEmployees = async () => {
        try {
            const res = await API.get("/admin/employees");
            setEmployees(res.data);
        } catch (error) {
            console.error(error);
        }
    };

    const deleteEmployee = async (id) => {

        if (!window.confirm("Delete this employee?")) return;

        try {
            await API.delete(`/admin/employees/${id}`);
            loadEmployees();
        } catch (error) {
            console.error(error);
        }
    };

    const searchEmployee = async () => {

        if (keyword.trim() === "") {
            loadEmployees();
            return;
        }

        try {

            const res = await API.get(
                `/admin/employees/search?keyword=${keyword}`
            );

            setEmployees(res.data);
            setCurrentPage(1);

        } catch (error) {
            console.error(error);
        }
    };

    const resetSearch = () => {
        setKeyword("");
        loadEmployees();
    };

    const lastIndex = currentPage * recordsPerPage;
    const firstIndex = lastIndex - recordsPerPage;

    const currentEmployees =
        employees.slice(firstIndex, lastIndex);

    const totalPages =
        Math.ceil(employees.length / recordsPerPage);

    return (

        <>
            <Navbar />

            <div className="d-flex">

                <AdminSidebar />

                <div className="container-fluid p-4">

                    {/* Employee Header */}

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


                    {/* Search Bar */}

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
                                        placeholder="🔍 Search Employee..."
                                        value={keyword}
                                        onChange={(e) =>
                                            setKeyword(e.target.value)
                                        }
                                    />

                                    <button
                                        className="btn btn-primary me-2"
                                        onClick={searchEmployee}
                                    >
                                        Search
                                    </button>

                                    <button
                                        className="btn btn-secondary"
                                        onClick={resetSearch}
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


                    {/* Employee Table */}

                    <div className="card shadow">

                        <div className="card-body">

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

                                    {currentEmployees.length > 0 ? (

                                        currentEmployees.map((emp, index) => (

                                            <tr key={emp.id}>

                                                <td>
                                                    {firstIndex + index + 1}
                                                </td>

                                                <td>

                                                    <img
                                                        src={
                                                            emp.photo
                                                                ? `http://localhost:8080/uploads/${emp.photo}`
                                                                : "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                                                        }
                                                        alt="Employee"
                                                        width="55"
                                                        height="55"
                                                        style={{
                                                            borderRadius: "50%",
                                                            objectFit: "cover",
                                                            border: "2px solid #0d6efd"
                                                        }}
                                                    />

                                                </td>

                                                <td>
                                                    <strong>
                                                        {emp.employeeCode}
                                                    </strong>
                                                </td>

                                                <td>
                                                    {emp.firstName}{" "}
                                                    {emp.lastName}
                                                </td>

                                                <td>
                                                    {emp.email}
                                                </td>

                                                <td>
                                                    {emp.phone}
                                                </td>

                                                <td>

                                                    <span className="badge bg-info">

                                                        {emp.department?.departmentName}

                                                    </span>

                                                </td>

                                                <td>

                                                    <span className="badge bg-secondary">

                                                        {emp.designation?.designationName}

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

                                                        {emp.status}

                                                    </span>

                                                </td>

                                                <td>

                                                    <div className="d-flex">

                                                        <Link
                                                            to={`/admin/employees/edit/${emp.id}`}
                                                            className="btn btn-warning btn-sm me-2"
                                                        >

                                                            ✏ Edit

                                                        </Link>

                                                        <button
                                                            className="btn btn-danger btn-sm"
                                                            onClick={() =>
                                                                deleteEmployee(emp.id)
                                                            }
                                                        >

                                                            🗑 Delete

                                                        </button>

                                                    </div>

                                                </td>

                                            </tr>

                                        ))

                                    ) : (

                                        <tr>

                                            <td
                                                colSpan="10"
                                                className="text-center"
                                            >

                                                No Employees Found

                                            </td>

                                        </tr>

                                    )}

                                </tbody>

                            </table>

                        </div>

                    </div>


                    {/* Pagination */}

                    <div className="d-flex justify-content-between align-items-center mt-4">

                        <div>

                            <strong>
                                Total Employees : {employees.length}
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

export default EmployeeList;