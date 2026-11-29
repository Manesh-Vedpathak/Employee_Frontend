import React, { useEffect, useState } from "react";
import API from "../../services/api";
import Navbar from "../../components/Navbar";
import AdminSidebar from "../../components/AdminSidebar";
import { Link } from "react-router-dom";

function AdminPayroll() {

    const [payrolls, setPayrolls] = useState([]);
    const [keyword, setKeyword] = useState("");

    // Pagination
    const [currentPage, setCurrentPage] = useState(1);
    const recordsPerPage = 5;

    useEffect(() => {
        loadPayrolls();
    }, []);

    const loadPayrolls = async () => {
        try {

            const res = await API.get("/admin/payroll");

            setPayrolls(res.data);
            setCurrentPage(1);

        } catch (error) {

            console.error(error);
            alert("Failed to load payroll.");

        }
    };

    const searchPayroll = () => {

        if (keyword.trim() === "") {

            loadPayrolls();

            return;
        }

        const filtered = payrolls.filter((p) =>
            `${p.employee.firstName} ${p.employee.lastName}`
                .toLowerCase()
                .includes(keyword.toLowerCase())
        );

        setPayrolls(filtered);
        setCurrentPage(1);

    };

    const resetSearch = () => {

        setKeyword("");

        loadPayrolls();

    };

    const deletePayroll = async (id) => {

        if (!window.confirm("Delete this payroll?")) {
            return;
        }

        try {

            await API.delete(`/admin/payroll/${id}`);

            loadPayrolls();

        } catch (error) {

            console.error(error);
            alert("Delete failed.");

        }

    };

    const downloadPdf = async (id) => {

        try {

            const response = await API.get(
                `/admin/payroll/${id}/pdf`,
                {
                    responseType: "blob",
                }
            );

            const url = window.URL.createObjectURL(
                new Blob([response.data])
            );

            const link = document.createElement("a");

            link.href = url;

            link.setAttribute(
                "download",
                "SalarySlip.pdf"
            );

            document.body.appendChild(link);

            link.click();

            link.remove();

        } catch (error) {

            console.error(error);

            alert("Failed to download PDF");

        }

    };

    // Pagination
    const lastIndex =
        currentPage * recordsPerPage;

    const firstIndex =
        lastIndex - recordsPerPage;

    const currentPayrolls =
        payrolls.slice(firstIndex, lastIndex);

    const totalPages =
        Math.ceil(
            payrolls.length / recordsPerPage
        );


    return (

        <>
            <Navbar />

            <div className="d-flex">

                <AdminSidebar />

                <div className="container-fluid p-4">


                    {/* =========================================
                        PAYROLL MANAGEMENT HEADER
                    ========================================= */}

                    <div className="card shadow border-0 mb-4">

                        <div className="card-body">

                            <h2 className="mb-1">
                                💰 Payroll Management
                            </h2>

                            <p className="text-muted mb-0">
                                Manage and view employee salary and payroll records.
                            </p>

                        </div>

                    </div>


                    {/* =========================================
                        SUMMARY CARDS
                    ========================================= */}

                    <div className="row mb-4">

                        <div className="col-md-3">

                            <div className="card bg-primary text-white shadow">

                                <div className="card-body text-center">

                                    <h6>
                                        Total Payrolls
                                    </h6>

                                    <h2>
                                        {payrolls.length}
                                    </h2>

                                </div>

                            </div>

                        </div>


                        <div className="col-md-3">

                            <div className="card bg-success text-white shadow">

                                <div className="card-body text-center">

                                    <h6>
                                        Total Salary
                                    </h6>

                                    <h4>

                                        ₹
                                        {
                                            payrolls.reduce(
                                                (sum, p) =>
                                                    sum + p.netSalary,
                                                0
                                            )
                                        }

                                    </h4>

                                </div>

                            </div>

                        </div>


                        <div className="col-md-3">

                            <div className="card bg-info text-white shadow">

                                <div className="card-body text-center">

                                    <h6>
                                        Allowances
                                    </h6>

                                    <h4>

                                        ₹
                                        {
                                            payrolls.reduce(
                                                (sum, p) =>
                                                    sum + p.allowances,
                                                0
                                            )
                                        }

                                    </h4>

                                </div>

                            </div>

                        </div>


                        <div className="col-md-3">

                            <div className="card bg-danger text-white shadow">

                                <div className="card-body text-center">

                                    <h6>
                                        Deductions
                                    </h6>

                                    <h4>

                                        ₹
                                        {
                                            payrolls.reduce(
                                                (sum, p) =>
                                                    sum + p.deductions,
                                                0
                                            )
                                        }

                                    </h4>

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
                                        placeholder="🔍 Search Employee..."
                                        value={keyword}
                                        onChange={(e) =>
                                            setKeyword(e.target.value)
                                        }
                                    />

                                </div>


                                <div className="col-md-7">

                                    <button
                                        className="btn btn-primary me-2"
                                        onClick={searchPayroll}
                                    >
                                        🔍 Search
                                    </button>


                                    <button
                                        className="btn btn-secondary me-2"
                                        onClick={resetSearch}
                                    >
                                        🔄 Reset
                                    </button>


                                    <Link
                                        to="/admin/payroll/add"
                                        className="btn btn-success"
                                    >
                                        ➕ Generate Payroll
                                    </Link>

                                </div>

                            </div>

                        </div>

                    </div>


                    {/* =========================================
                        PAYROLL TABLE
                    ========================================= */}

                    <div className="card shadow">

                        <div className="card-header bg-primary text-white">

                            <h4 className="mb-0">
                                Payroll Records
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
                                                Month
                                            </th>

                                            <th>
                                                Year
                                            </th>

                                            <th>
                                                Basic Salary
                                            </th>

                                            <th>
                                                Allowance
                                            </th>

                                            <th>
                                                Deduction
                                            </th>

                                            <th>
                                                Net Salary
                                            </th>

                                            <th>
                                                Action
                                            </th>

                                        </tr>

                                    </thead>


                                    <tbody>

                                        {currentPayrolls.length > 0 ? (

                                            currentPayrolls.map(
                                                (p, index) => (

                                                    <tr key={p.id}>

                                                        <td>
                                                            {firstIndex + index + 1}
                                                        </td>


                                                        <td>

                                                            <strong>

                                                                {
                                                                    p.employee.firstName
                                                                }{" "}

                                                                {
                                                                    p.employee.lastName
                                                                }

                                                            </strong>

                                                        </td>


                                                        <td>
                                                            {p.month}
                                                        </td>


                                                        <td>
                                                            {p.year}
                                                        </td>


                                                        <td>
                                                            ₹ {p.basicSalary}
                                                        </td>


                                                        <td>

                                                            <span className="badge bg-info">

                                                                ₹ {p.allowances}

                                                            </span>

                                                        </td>


                                                        <td>

                                                            <span className="badge bg-danger">

                                                                ₹ {p.deductions}

                                                            </span>

                                                        </td>


                                                        <td>

                                                            <span className="badge bg-success fs-6">

                                                                ₹ {p.netSalary}

                                                            </span>

                                                        </td>


                                                        <td>

                                                            <div className="d-flex">

                                                                <button
                                                                    className="btn btn-success btn-sm me-2"
                                                                    onClick={() =>
                                                                        downloadPdf(
                                                                            p.id
                                                                        )
                                                                    }
                                                                >
                                                                    📄 PDF
                                                                </button>


                                                                <Link
                                                                    to={`/admin/payroll/edit/${p.id}`}
                                                                    className="btn btn-warning btn-sm me-2"
                                                                >
                                                                    ✏ Edit
                                                                </Link>


                                                                <button
                                                                    className="btn btn-danger btn-sm"
                                                                    onClick={() =>
                                                                        deletePayroll(
                                                                            p.id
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
                                                    colSpan="9"
                                                    className="text-center py-4"
                                                >
                                                    No Payroll Records Found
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
                                Total Payrolls : {payrolls.length}
                            </strong>

                        </div>


                        <div>

                            <button
                                className="btn btn-outline-primary me-2"
                                disabled={currentPage === 1}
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
                                    currentPage === totalPages ||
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

export default AdminPayroll;