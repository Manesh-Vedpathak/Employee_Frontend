import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";

// Authentication
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";

// Protected Route
import ProtectedRoute from "./components/ProtectedRoute";

// Admin Pages
import Dashboard from "./pages/admin/Dashboard";
import EmployeeList from "./pages/admin/EmployeeList";
import AddEmployee from "./pages/admin/AddEmployee";
import EditEmployee from "./pages/admin/EditEmployee";
import DepartmentList from "./pages/admin/DepartmentList";
import AddDepartment from "./pages/admin/AddDepartment";
import EditDepartment from "./pages/admin/EditDepartment";
import DesignationList from "./pages/admin/DesignationList";
import AddDesignation from "./pages/admin/AddDesignation";
import EditDesignation from "./pages/admin/EditDesignation";
import AttendanceList from "./pages/admin/AttendanceList";
import AdminPayroll from "./pages/admin/AdminPayroll";
import AddPayroll from "./pages/admin/AddPayroll";
import EditPayroll from "./pages/admin/EditPayroll";
import AdminReports from "./pages/admin/AdminReports";
import Analytics from "./pages/admin/Analytics";
import LeaveList from "./pages/admin/LeaveList";
import AdminNotifications from "./pages/admin/AdminNotifications";
import AddNotification from "./pages/admin/AddNotification";

// Employee Pages
import EmployeeDashboard from "./pages/employee/EmployeeDashboard";
import Profile from "./pages/employee/EmployeeProfile";
import EmployeeAttendance from "./pages/employee/EmployeeAttendance";
import ApplyLeave from "./pages/employee/ApplyLeave";
import MyLeaves from "./pages/employee/MyLeaves";
import EmployeePayroll from "./pages/employee/EmployeePayroll";
import EmployeeNotifications from "./pages/employee/EmployeeNotifications";


function App() {

    return (

        <BrowserRouter>

            <Routes>

                {/* ================= AUTHENTICATION ================= */}

                {/* PUBLIC HOME PAGE */}

<Route
    path="/"
    element={<Home />}
/>

{/* LOGIN PAGE */}

<Route
    path="/login"
    element={<Login />}
/>

                <Route
                    path="/register"
                    element={<Register />}
                />

                <Route
                    path="/forgot-password"
                    element={<ForgotPassword />}
                />


                {/* ================= ADMIN ROUTES ================= */}

                <Route
                    path="/admin/dashboard"
                    element={
                        <ProtectedRoute role="ADMIN">
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/employees"
                    element={
                        <ProtectedRoute role="ADMIN">
                            <EmployeeList />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/employees/add"
                    element={
                        <ProtectedRoute role="ADMIN">
                            <AddEmployee />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/employees/edit/:id"
                    element={
                        <ProtectedRoute role="ADMIN">
                            <EditEmployee />
                        </ProtectedRoute>
                    }
                />


                {/* ================= DEPARTMENTS ================= */}

                <Route
                    path="/admin/departments"
                    element={
                        <ProtectedRoute role="ADMIN">
                            <DepartmentList />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/departments/add"
                    element={
                        <ProtectedRoute role="ADMIN">
                            <AddDepartment />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/departments/edit/:id"
                    element={
                        <ProtectedRoute role="ADMIN">
                            <EditDepartment />
                        </ProtectedRoute>
                    }
                />


                {/* ================= DESIGNATIONS ================= */}

                <Route
                    path="/admin/designations"
                    element={
                        <ProtectedRoute role="ADMIN">
                            <DesignationList />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/designations/add"
                    element={
                        <ProtectedRoute role="ADMIN">
                            <AddDesignation />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/designations/edit/:id"
                    element={
                        <ProtectedRoute role="ADMIN">
                            <EditDesignation />
                        </ProtectedRoute>
                    }
                />


                {/* ================= ATTENDANCE ================= */}

                <Route
                    path="/admin/attendance"
                    element={
                        <ProtectedRoute role="ADMIN">
                            <AttendanceList />
                        </ProtectedRoute>
                    }
                />


                {/* ================= LEAVE ================= */}

                <Route
                    path="/admin/leavelist"
                    element={
                        <ProtectedRoute role="ADMIN">
                            <LeaveList />
                        </ProtectedRoute>
                    }
                />


                {/* ================= PAYROLL ================= */}

                <Route
                    path="/admin/payroll"
                    element={
                        <ProtectedRoute role="ADMIN">
                            <AdminPayroll />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/payroll/add"
                    element={
                        <ProtectedRoute role="ADMIN">
                            <AddPayroll />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/payroll/edit/:id"
                    element={
                        <ProtectedRoute role="ADMIN">
                            <EditPayroll />
                        </ProtectedRoute>
                    }
                />


                {/* ================= NOTIFICATIONS ================= */}

                <Route
                    path="/admin/notifications"
                    element={
                        <ProtectedRoute role="ADMIN">
                            <AdminNotifications />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/notifications/add"
                    element={
                        <ProtectedRoute role="ADMIN">
                            <AddNotification />
                        </ProtectedRoute>
                    }
                />


                {/* ================= REPORTS ================= */}

                <Route
                    path="/admin/reports"
                    element={
                        <ProtectedRoute role="ADMIN">
                            <AdminReports />
                        </ProtectedRoute>
                    }
                />


                {/* ================= ANALYTICS ================= */}

                <Route
                    path="/admin/analytics"
                    element={
                        <ProtectedRoute role="ADMIN">
                            <Analytics />
                        </ProtectedRoute>
                    }
                />


                {/* ================= EMPLOYEE ROUTES ================= */}

                <Route
                    path="/employee-dashboard"
                    element={
                        <ProtectedRoute role="EMPLOYEE">
                            <EmployeeDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/employee/profile"
                    element={
                        <ProtectedRoute role="EMPLOYEE">
                            <Profile />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/employee/attendance"
                    element={
                        <ProtectedRoute role="EMPLOYEE">
                            <EmployeeAttendance />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/employee/apply-leave"
                    element={
                        <ProtectedRoute role="EMPLOYEE">
                            <ApplyLeave />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/employee/my-leaves"
                    element={
                        <ProtectedRoute role="EMPLOYEE">
                            <MyLeaves />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/employee/payroll"
                    element={
                        <ProtectedRoute role="EMPLOYEE">
                            <EmployeePayroll />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/employee/notifications"
                    element={
                        <ProtectedRoute role="EMPLOYEE">
                            <EmployeeNotifications />
                        </ProtectedRoute>
                    }
                />

            </Routes>

        </BrowserRouter>

    );
}

export default App;