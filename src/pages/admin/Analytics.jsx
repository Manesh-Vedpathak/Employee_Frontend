import React, { useEffect, useState } from "react";
import API from "../../services/api";
import Navbar from "../../components/Navbar";
import AdminSidebar from "../../components/AdminSidebar";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar, Pie, Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function Analytics() {
  const [dashboard, setDashboard] = useState({});
  const [department, setDepartment] = useState([]);
  const [leave, setLeave] = useState([]);
  const [payroll, setPayroll] = useState([]);
  const [attendance, setAttendance] = useState([]);

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      const dashboardRes = await API.get("/admin/analytics/dashboard");
      const departmentRes = await API.get("/admin/analytics/department");
      const leaveRes = await API.get("/admin/analytics/leave");
      const payrollRes = await API.get("/admin/analytics/payroll");
      const attendanceRes = await API.get("/admin/analytics/attendance");

      setDashboard(dashboardRes.data);
      setDepartment(departmentRes.data);
      setLeave(leaveRes.data);
      setPayroll(payrollRes.data);
      setAttendance(attendanceRes.data);
    } catch (error) {
      console.log(error);
    }
  };

  const monthNames = [
    "",
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  return (
<>
    <Navbar />

    <div className="d-flex">

        <AdminSidebar />

        <div className="container-fluid p-4">

            <div className="card shadow border-0 mb-4">

                <div className="card-body">

                    <h2 className="mb-1">
                        📊 Analytics Management
                    </h2>

                    <p className="text-muted mb-0">
                        Monitor employees, departments, attendance, payroll and leave statistics.
                    </p>

                </div>

            </div>

            <div className="row">

                <div className="col-lg-2 col-md-4 mb-4">

                    <div className="card bg-primary text-white shadow-lg border-0">

                        <div className="card-body text-center">

                            <h1>👨‍💼</h1>

                            <h6>Total Employees</h6>

                            <h2>{dashboard.totalEmployees}</h2>

                        </div>

                    </div>

                </div>

                <div className="col-lg-2 col-md-4 mb-4">

                    <div className="card bg-success text-white shadow-lg border-0">

                        <div className="card-body text-center">

                            <h1>🏢</h1>

                            <h6>Departments</h6>

                            <h2>{dashboard.totalDepartments}</h2>

                        </div>

                    </div>

                </div>

                <div className="col-lg-2 col-md-4 mb-4">

                    <div className="card bg-warning text-dark shadow-lg border-0">

                        <div className="card-body text-center">

                            <h1>👔</h1>

                            <h6>Designations</h6>

                            <h2>{dashboard.totalDesignations}</h2>

                        </div>

                    </div>

                </div>

                <div className="col-lg-2 col-md-4 mb-4">

                    <div className="card bg-info text-white shadow-lg border-0">

                        <div className="card-body text-center">

                            <h1>🕒</h1>

                            <h6>Attendance</h6>

                            <h2>{dashboard.totalAttendance}</h2>

                        </div>

                    </div>

                </div>

                <div className="col-lg-2 col-md-4 mb-4">

                    <div className="card bg-danger text-white shadow-lg border-0">

                        <div className="card-body text-center">

                            <h1>📝</h1>

                            <h6>Leaves</h6>

                            <h2>{dashboard.totalLeaves}</h2>

                        </div>

                    </div>

                </div>

                <div className="col-lg-2 col-md-4 mb-4">

                    <div className="card bg-dark text-white shadow-lg border-0">

                        <div className="card-body text-center">

                            <h1>💰</h1>

                            <h6>Payroll</h6>

                            <h2>{dashboard.totalPayrolls}</h2>

                        </div>

                    </div>

                </div>

            </div>

            <div className="row mt-4">
              {/* Department Analytics */}

<div className="col-lg-6 mb-4">

    <div className="card shadow-lg border-0">

        <div className="card-header bg-primary text-white">

            <h5 className="mb-0">
                🏢 Department Analytics
            </h5>

        </div>

        <div className="card-body">

            <Bar
                data={{
                    labels: department.map(
                        d => d.departmentName
                    ),
                 datasets: [
{
    label: "Employees",
    data: department.map(d => d.employeeCount),
    backgroundColor: "#0d6efd",
    borderColor: "#084298",
    borderWidth: 1
}
],
                }}
                options={{
                    responsive: true,
                    plugins: {
                        legend: {
                            position: "top",
                        },
                    },
                }}
            />

        </div>

    </div>

</div>

{/* Leave Analytics */}

<div className="col-lg-6 mb-4">

    <div className="card shadow-lg border-0">

        <div className="card-header bg-success text-white">

            <h5 className="mb-0">
                📝 Leave Analytics
            </h5>

        </div>

        <div className="card-body">

            <Pie
    data={{
        labels: leave.map(l => l.status),
        datasets: [
            {
                data: leave.map(l => l.count),

                backgroundColor: [
                    "#198754", // Approved - Green
                    "#ffc107", // Pending - Yellow
                    "#dc3545", // Rejected - Red
                    "#0d6efd", // Blue
                    "#6f42c1", // Purple
                    "#fd7e14"  // Orange
                ],

                borderColor: "#ffffff",
                borderWidth: 2
            }
        ],
    }}
    options={{
        responsive: true,
        plugins: {
            legend: {
                position: "bottom",
            },
        },
    }}
/>

        </div>

    </div>

</div>

</div>

<div className="row mt-4">
{/* Payroll Analytics */}

<div className="col-lg-6 mb-4">

    <div className="card shadow-lg border-0">

        <div className="card-header bg-warning text-dark">

            <h5 className="mb-0">
                💰 Payroll Analytics
            </h5>

        </div>

        <div className="card-body">

            <Bar
                data={{
                    labels: payroll.map(
                        p => p.month
                    ),
                    datasets: [
{
    label: "Total Salary",
    data: payroll.map(p => p.totalSalary),
    backgroundColor: "#fd7e14",
    borderColor: "#b45309",
    borderWidth: 1
}
],
                }}
                options={{
                    responsive: true,
                    plugins: {
                        legend: {
                            position: "top",
                        },
                    },
                }}
            />

        </div>

    </div>

</div>


{/* Attendance Analytics */}

<div className="col-lg-6 mb-4">

    <div className="card shadow-lg border-0">

        <div className="card-header bg-info text-white">

            <h5 className="mb-0">
                📅 Attendance Analytics
            </h5>

        </div>

        <div className="card-body">

            <Line
                data={{
                    labels: attendance.map(
                        a => monthNames[a.month]
                    ),
                   datasets: [
{
    label: "Attendance",
    data: attendance.map(a => a.attendanceCount),
    borderColor: "#0dcaf0",
    backgroundColor: "#0dcaf0",
    fill: false,
    tension: 0.4
}
],
                }}
                options={{
                    responsive: true,
                    plugins: {
                        legend: {
                            position: "top",
                        },
                    },
                }}
            />

        </div>

    </div>

</div>

</div> {/* row */}

<hr className="my-4" />

<div className="card shadow border-0">

    <div className="card-body text-center">

        <h4 className="text-primary">
            📈 Employee Management System Analytics
        </h4>

        <p className="text-muted mb-0">
            This dashboard provides a complete overview of Employees,
            Departments, Designations, Attendance, Leave Requests,
            and Payroll statistics with interactive charts for better
            decision-making.
        </p>

    </div>

</div>

</div> {/* container-fluid */}

</div> {/* d-flex */}

</>

);

}

export default Analytics;