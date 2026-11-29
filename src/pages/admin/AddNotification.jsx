import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";
import Navbar from "../../components/Navbar";
import AdminSidebar from "../../components/AdminSidebar";

function AddNotification() {

    const navigate = useNavigate();

    const [employees, setEmployees] = useState([]);

    const [form, setForm] = useState({
        title: "",
        message: "",
        employeeId: ""
    });

    useEffect(() => {
        loadEmployees();
    }, []);

    const loadEmployees = async () => {
        try {
            const res = await API.get("/admin/employees");
            setEmployees(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        const data = {
            title: form.title,
            message: form.message,
            employee: form.employeeId
                ? { id: Number(form.employeeId) }
                : null
        };

        try {

            await API.post("/admin/notifications", data);

            alert("Notification Sent Successfully");

            navigate("/admin/notifications");

        } catch (err) {

            console.error(err);

            alert("Failed");

        }

    };

    return (
<>
    <Navbar />

    <div className="d-flex">

        <AdminSidebar />

        <div className="container-fluid p-4">

            <div className="row justify-content-center">

                <div className="col-lg-8">

                    <div className="card shadow-lg border-0">

                        <div
                            className="card-header text-white"
                            style={{
                                background:
                                    "linear-gradient(90deg,#198754,#20c997)"
                            }}
                        >

                            <h3 className="mb-0">

                                🔔 Send Notification

                            </h3>

                            <small>
                                Send notifications to employees
                            </small>

                        </div>

                        <div className="card-body p-4">

                            <form onSubmit={handleSubmit}>

                                <div className="row">
                                    <div className="col-md-12 mb-4">

    <label className="form-label fw-bold">
        Notification Title
    </label>

    <input
        type="text"
        className="form-control form-control-lg"
        name="title"
        placeholder="Enter Notification Title"
        value={form.title}
        onChange={handleChange}
        required
    />

</div>

<div className="col-md-12 mb-4">

    <label className="form-label fw-bold">
        Notification Message
    </label>

    <textarea
        className="form-control"
        rows="5"
        name="message"
        placeholder="Type your notification message here..."
        value={form.message}
        onChange={handleChange}
        required
    />

</div>

<div className="col-md-12 mb-4">

    <label className="form-label fw-bold">
        Select Recipient
    </label>

    <select
        className="form-select form-select-lg"
        name="employeeId"
        value={form.employeeId}
        onChange={handleChange}
    >

        <option value="">
            🌍 All Employees
        </option>

        {employees.map((emp) => (

            <option
                key={emp.id}
                value={emp.id}
            >
                {emp.employeeCode} - {emp.firstName} {emp.lastName}
            </option>

        ))}

    </select>

    <small className="text-muted">
        Leave "All Employees" selected to send the notification to everyone.
    </small>

</div>
</div> {/* Close row */}

<div className="d-flex justify-content-end mt-3">

    <button
        type="submit"
        className="btn btn-success btn-lg me-3 px-4"
    >
        🔔 Send Notification
    </button>

    <button
        type="button"
        className="btn btn-outline-secondary btn-lg px-4"
        onClick={() => navigate("/admin/notifications")}
    >
        ❌ Cancel
    </button>

</div>

</form>

</div> {/* card-body */}

</div> {/* card */}

</div> {/* col-lg-8 */}

</div> {/* row */}

</div> {/* container-fluid */}

</div> {/* d-flex */}

</>

);

}

export default AddNotification;