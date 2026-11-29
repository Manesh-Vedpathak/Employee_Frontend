import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import AdminSidebar from "../../components/AdminSidebar";
import API from "../../services/api";
import WeatherWidget from "../../components/WeatherWidget";


function Dashboard() {

    const [stats, setStats] = useState({
        totalEmployees: 0,
        totalDepartments: 0,
        pendingLeaves: 0,
        totalPayroll: 0
    });

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = async () => {
        try {
            const res = await API.get("/dashboard/admin");
            setStats(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <>
            <Navbar />

            <div className="d-flex">

                <AdminSidebar />

                <div className="container-fluid p-4">

    <div className="mb-4">
        <h2 className="fw-bold">
            Welcome, {localStorage.getItem("username")}
        </h2>

       
    </div>

    <div className="row mt-4">

    {/* Total Employees */}
    <div className="col-md-3 mb-3">
        <div className="card bg-primary text-white shadow">
            <div className="card-body text-center">
                <h1>👨‍💼</h1>
                <h6>Total Employees</h6>
                <h3>{stats.totalEmployees}</h3>
                <p className="mb-0">Registered Employees</p>
            </div>
        </div>
    </div>

    {/* Departments */}
    <div className="col-md-3 mb-3">
        <div className="card bg-success text-white shadow">
            <div className="card-body text-center">
                <h1>🏢</h1>
                <h6>Departments</h6>
                <h3>{stats.totalDepartments}</h3>
                <p className="mb-0">Active Departments</p>
            </div>
        </div>
    </div>

    {/* Pending Leaves */}
    <div className="col-md-3 mb-3">
        <div className="card bg-warning text-dark shadow">
            <div className="card-body text-center">
                <h1>📋</h1>
                <h6>Pending Leaves</h6>
                <h3>{stats.pendingLeaves}</h3>
                <p className="mb-0">Waiting for Approval</p>
            </div>
        </div>
    </div>

    {/* Payroll */}
    <div className="col-md-3 mb-3">
        <div className="card bg-danger text-white shadow">
            <div className="card-body text-center">
                <h1>💰</h1>
                <h6>Total Payroll</h6>
                <h3> {stats.totalPayroll}</h3>
                <p className="mb-0">Current Month</p>
            </div>
        </div>
    </div>

</div>

<div className="row mt-4">
    <div className="col-md-4">
        <WeatherWidget />
    </div>
</div>
</div>
</div>

        </>
    );
}

export default Dashboard;