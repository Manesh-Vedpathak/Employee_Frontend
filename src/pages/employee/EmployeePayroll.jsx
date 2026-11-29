import React, { useCallback, useEffect, useState } from "react";
import API from "../../services/api";
import Navbar from "../../components/Navbar";
import EmployeeSidebar from "../../components/EmployeeSidebar";

function EmployeePayroll() {

    const [payrolls, setPayrolls] = useState([]);

    const employeeId = localStorage.getItem("employeeId");


    // Load payroll
    const loadPayroll = useCallback(async () => {

        try {

            const res = await API.get(
                `/employee/payroll/${employeeId}`
            );

            setPayrolls(res.data);

        } catch (error) {

            console.error(error);
            alert("Failed to load payroll.");

        }

    }, [employeeId]);


    // Load payroll when page opens
    useEffect(() => {

        loadPayroll();

    }, [loadPayroll]);


    // Download Salary Slip PDF
    const downloadPdf = async (id) => {

        try {

            const response = await API.get(
                `/employee/payroll/${id}/pdf`,
                {
                    responseType: "blob"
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

            window.URL.revokeObjectURL(url);

        } catch (error) {

            console.error(error);

            alert("Failed to download PDF");

        }
    };


    return (
        <>
            <Navbar />

            <div className="d-flex">

                <EmployeeSidebar />

                <div className="container-fluid p-4">


                    {/* Payroll History */}

                    <div className="card shadow-lg border-0">


                        {/* Payroll Header */}

                        <div
                            className="card-header text-white"
                            style={{
                                background:
                                    "linear-gradient(90deg,#0d6efd,#6610f2)"
                            }}
                        >

                            <h3 className="mb-0">
                                💰 Payroll History
                            </h3>

                            <small>
                                View all salary records and download salary slips.
                            </small>

                        </div>


                        <div className="card-body p-4">


                            {/* Summary Cards */}

                            <div className="row mb-4">


                                {/* Total Payrolls */}

                                <div className="col-md-4">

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


                                {/* Total Net Salary */}

                                <div className="col-md-4">

                                    <div className="card bg-success text-white shadow">

                                        <div className="card-body text-center">

                                            <h6>
                                                Total Net Salary
                                            </h6>

                                            <h4>
                                                ₹
                                                {
                                                    payrolls.reduce(
                                                        (sum, p) =>
                                                            sum +
                                                            Number(
                                                                p.netSalary || 0
                                                            ),
                                                        0
                                                    )
                                                }
                                            </h4>

                                        </div>

                                    </div>

                                </div>


                                {/* Total Allowances */}

                                <div className="col-md-4">

                                    <div className="card bg-warning text-dark shadow">

                                        <div className="card-body text-center">

                                            <h6>
                                                Total Allowances
                                            </h6>

                                            <h4>
                                                ₹
                                                {
                                                    payrolls.reduce(
                                                        (sum, p) =>
                                                            sum +
                                                            Number(
                                                                p.allowances || 0
                                                            ),
                                                        0
                                                    )
                                                }
                                            </h4>

                                        </div>

                                    </div>

                                </div>

                            </div>


                            {/* Payroll Table */}

                            <div className="table-responsive">

                                <table className="table table-hover align-middle">

                                    <thead className="table-dark">

                                        <tr>

                                            <th>#</th>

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
                                                Allowances
                                            </th>

                                            <th>
                                                Deductions
                                            </th>

                                            <th>
                                                Net Salary
                                            </th>

                                            <th>
                                                Salary Slip
                                            </th>

                                        </tr>

                                    </thead>


                                    <tbody>

                                        {payrolls.length > 0 ? (

                                            payrolls.map((p, index) => (

                                                <tr key={p.id}>

                                                    <td>
                                                        {index + 1}
                                                    </td>


                                                    <td>
                                                        <strong>
                                                            {p.month}
                                                        </strong>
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

                                                        <button
                                                            className="btn btn-success btn-sm"
                                                            onClick={() =>
                                                                downloadPdf(
                                                                    p.id
                                                                )
                                                            }
                                                        >

                                                            📄 Download PDF

                                                        </button>

                                                    </td>

                                                </tr>

                                            ))

                                        ) : (

                                            <tr>

                                                <td
                                                    colSpan="8"
                                                    className="text-center text-muted"
                                                >
                                                    No Payroll Records Available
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

                                    Total Payroll Records :{" "}
                                    {payrolls.length}

                                </h6>


                                <button
                                    type="button"
                                    className="btn btn-outline-primary btn-lg"
                                    onClick={loadPayroll}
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

export default EmployeePayroll;