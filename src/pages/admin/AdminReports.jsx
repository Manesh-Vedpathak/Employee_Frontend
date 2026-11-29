import React, { useEffect, useState } from "react";
import API from "../../services/api";
import Navbar from "../../components/Navbar";
import AdminSidebar from "../../components/AdminSidebar";

function AdminReports() {

    const [report, setReport] = useState({
        totalEmployees: 0,
        totalDepartments: 0,
        totalDesignations: 0,
        totalAttendance: 0,
        totalLeaveRequests: 0,
        totalPayrolls: 0
    });

    useEffect(() => {
        loadReport();
    }, []);

    const loadReport = async () => {
        try {
            const res = await API.get("/admin/reports/summary");
            setReport(res.data);
        } catch (err) {
            console.error(err);
            alert("Failed to load reports");
        }
    };

    const downloadPdf = async () => {
    try {
        const response = await API.get("/admin/reports/summary/pdf", {
            responseType: "blob",
        });

        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement("a");

        link.href = url;
        link.setAttribute("download", "Summary_Report.pdf");

        document.body.appendChild(link);
        link.click();
        link.remove();
    } catch (error) {
        console.error(error);
        alert("Failed to download PDF");
    }
};

   return (
<>
    <Navbar />

    <div className="d-flex">

        <AdminSidebar />

        <div className="container-fluid p-4">

            <div className="card shadow border-0 mb-4">

                <div className="card-body d-flex justify-content-between align-items-center">

                    <div>

                        <h2 className="mb-1">
                            📊 Reports Management
                        </h2>

                        <p className="text-muted mb-0">
                            View organization reports and download the summary report.
                        </p>

                    </div>

                </div>

            </div>

            <div className="row">
                <div className="col-lg-4 col-md-6 mb-4">

    <div className="card border-0 shadow-lg bg-primary text-white">

        <div className="card-body text-center">

            <h1>👨‍💼</h1>

            <h5>Total Employees</h5>

            <h2>{report.totalEmployees}</h2>

        </div>

    </div>

</div>

<div className="col-lg-4 col-md-6 mb-4">

    <div className="card border-0 shadow-lg bg-success text-white">

        <div className="card-body text-center">

            <h1>🏢</h1>

            <h5>Total Departments</h5>

            <h2>{report.totalDepartments}</h2>

        </div>

    </div>

</div>

<div className="col-lg-4 col-md-6 mb-4">

    <div className="card border-0 shadow-lg bg-warning text-dark">

        <div className="card-body text-center">

            <h1>👔</h1>

            <h5>Total Designations</h5>

            <h2>{report.totalDesignations}</h2>

        </div>

    </div>

</div>

<div className="col-lg-4 col-md-6 mb-4">

    <div className="card border-0 shadow-lg bg-info text-white">

        <div className="card-body text-center">

            <h1>🕒</h1>

            <h5>Total Attendance</h5>

            <h2>{report.totalAttendance}</h2>

        </div>

    </div>

</div>

<div className="col-lg-4 col-md-6 mb-4">

    <div className="card border-0 shadow-lg bg-danger text-white">

        <div className="card-body text-center">

            <h1>📝</h1>

            <h5>Total Leave Requests</h5>

            <h2>{report.totalLeaveRequests}</h2>

        </div>

    </div>

</div>

<div className="col-lg-4 col-md-6 mb-4">

    <div className="card border-0 shadow-lg bg-dark text-white">

        <div className="card-body text-center">

            <h1>💰</h1>

            <h5>Total Payrolls</h5>

            <h2>{report.totalPayrolls}</h2>

        </div>

    </div>

</div>
<div className="col-12">

    <div className="card shadow-lg border-0 mt-3">

        <div className="card-body text-center">

            <h4 className="text-primary mb-3">
                📈 Organization Summary Report
            </h4>

            <p className="text-muted">

                Generate and download the latest Employee Management
                System summary report including Employees, Departments,
                Designations, Attendance, Leave Requests and Payroll
                information.

            </p>

            <button
                className="btn btn-danger btn-lg px-4"
                onClick={downloadPdf}
            >
                📄 Download Summary Report
            </button>

        </div>

    </div>

</div>

</div> {/* row */}

</div> {/* container-fluid */}

</div> {/* d-flex */}

</>

);

}

export default AdminReports;