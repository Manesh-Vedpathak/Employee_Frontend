import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import EmployeeSidebar from "../../components/EmployeeSidebar";
import API from "../../services/api";
import WeatherWidget from "../../components/WeatherWidget";

function EmployeeDashboard() {

    const [employeeName, setEmployeeName] = useState("");

    const [dashboard, setDashboard] = useState({
        attendanceStatus: "",
        leaveBalance: 0,
        latestSalary: 0,
        unreadNotifications: 0
    });

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = async () => {
        try {

            const response = await API.get("/employee/dashboard");

            setEmployeeName(response.data.employeeName);

            setDashboard({
                attendanceStatus: response.data.attendanceStatus,
                leaveBalance: response.data.leaveBalance,
                latestSalary: response.data.latestSalary,
                unreadNotifications: response.data.unreadNotifications
            });

        } catch (error) {
            console.log(error);
        }
    };

    return (
        <>
            <Navbar />

            <div className="d-flex">

                <EmployeeSidebar />

                <div className="container-fluid p-4">

                    {/* Welcome Message */}
                    <h4 className="mb-4 fw-bold">
                        Welcome, {employeeName}
                    </h4>

                    {/* Dashboard Cards */}
                    <div className="row">

                        {/* Attendance */}
                        <div className="col-md-3 mb-3">

                            <div className="card bg-primary text-white shadow">

                                <div className="card-body text-center">

                                    <h1>🕒</h1>

                                    <h6>Today's Attendance</h6>

                                    <h4>
                                        {dashboard.attendanceStatus}
                                    </h4>

                                </div>

                            </div>

                        </div>

                        {/* Leave Balance */}
                        <div className="col-md-3 mb-3">

                            <div className="card bg-success text-white shadow">

                                <div className="card-body text-center">

                                    <h1>📅</h1>

                                    <h6>Leave Balance</h6>

                                    <h4>
                                        {dashboard.leaveBalance} Days
                                    </h4>

                                </div>

                            </div>

                        </div>

                        {/* Latest Salary */}
                        <div className="col-md-3 mb-3">

                            <div className="card bg-warning text-dark shadow">

                                <div className="card-body text-center">

                                    <h1>💰</h1>

                                    <h6>Latest Salary</h6>

                                    <h4>
                                        ₹ {dashboard.latestSalary}
                                    </h4>

                                </div>

                            </div>

                        </div>

                        {/* Notifications */}
                        <div className="col-md-3 mb-3">

                            <div className="card bg-danger text-white shadow">

                                <div className="card-body text-center">

                                    <h1>🔔</h1>

                                    <h6>Notifications</h6>

                                    <h4>
                                        {dashboard.unreadNotifications}
                                    </h4>

                                </div>

                            </div>

                        </div>

                    </div>

                    {/* Weather */}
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

export default EmployeeDashboard;