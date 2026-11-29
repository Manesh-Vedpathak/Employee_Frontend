import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";
import Navbar from "../../components/Navbar";
import AdminSidebar from "../../components/AdminSidebar";

function AddPayroll() {

    const navigate = useNavigate();

    const [employees, setEmployees] = useState([]);

    const [form, setForm] = useState({
        employeeId: "",
        month: "",
        year: "",
        basicSalary: "",
        allowances: "",
        deductions: "",
        netSalary: 0
    });

    useEffect(() => {
        loadEmployees();
    }, []);

    const loadEmployees = async () => {
        try {
            const res = await API.get("/admin/employees");
            setEmployees(res.data);
        } catch (error) {
            console.log(error);
            alert("Unable to load employees");
        }
    };

    const handleChange = (e) => {

        const { name, value } = e.target;

        const updated = {
            ...form,
            [name]: value
        };

        updated.netSalary =
            (Number(updated.basicSalary) || 0) +
            (Number(updated.allowances) || 0) -
            (Number(updated.deductions) || 0);

        setForm(updated);
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await API.post(
                `/admin/payroll/${form.employeeId}`,
                {
                    month: form.month,
                    year: form.year,
                    basicSalary: form.basicSalary,
                    allowances: form.allowances,
                    deductions: form.deductions,
                    netSalary: form.netSalary
                }
            );

            alert("Payroll Generated Successfully");

            navigate("/admin/payroll");

        } catch (error) {

            console.log(error);

            alert("Failed to Generate Payroll");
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
                                💰 Generate Payroll
                            </h3>

                            <small>
                                Create payroll for an employee
                            </small>

                        </div>

                        <div className="card-body p-4">

                            <form onSubmit={handleSubmit}>

                                <div className="row">
                                    {/* Payroll Information */}

<div className="col-12">

    <h4 className="text-success mb-3">
        💰 Payroll Information
    </h4>

    <hr />

</div>

<div className="col-md-12 mb-4">

    <label className="form-label fw-bold">
        Employee
    </label>

    <select
        className="form-select form-select-lg"
        name="employeeId"
        value={form.employeeId}
        onChange={handleChange}
        required
    >

        <option value="">
            Select Employee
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

</div>

<div className="col-md-6 mb-4">

    <label className="form-label fw-bold">
        Month
    </label>

    <input
        type="text"
        className="form-control form-control-lg"
        name="month"
        placeholder="Enter Month"
        value={form.month}
        onChange={handleChange}
        required
    />

</div>

<div className="col-md-6 mb-4">

    <label className="form-label fw-bold">
        Year
    </label>

    <input
        type="number"
        className="form-control form-control-lg"
        name="year"
        placeholder="Enter Year"
        value={form.year}
        onChange={handleChange}
        required
    />

</div>

<div className="col-md-6 mb-4">

    <label className="form-label fw-bold">
        Basic Salary
    </label>

    <input
        type="number"
        className="form-control form-control-lg"
        name="basicSalary"
        placeholder="Enter Basic Salary"
        value={form.basicSalary}
        onChange={handleChange}
        required
    />

</div>

<div className="col-md-6 mb-4">

    <label className="form-label fw-bold">
        Allowances
    </label>

    <input
        type="number"
        className="form-control form-control-lg"
        name="allowances"
        placeholder="Enter Allowances"
        value={form.allowances}
        onChange={handleChange}
    />

</div>

<div className="col-md-6 mb-4">

    <label className="form-label fw-bold">
        Deductions
    </label>

    <input
        type="number"
        className="form-control form-control-lg"
        name="deductions"
        placeholder="Enter Deductions"
        value={form.deductions}
        onChange={handleChange}
    />

</div>

<div className="col-md-6 mb-4">

    <label className="form-label fw-bold">
        Net Salary
    </label>

    <input
        type="number"
        className="form-control form-control-lg bg-light fw-bold text-success"
        value={form.netSalary}
        readOnly
    />

</div>
</div> {/* Close row */}

<hr className="mt-4" />

<div className="d-flex justify-content-end">

    <button
        type="button"
        className="btn btn-outline-secondary btn-lg me-3 px-4"
        onClick={() => navigate("/admin/payroll")}
    >
        ❌ Cancel
    </button>

    <button
        type="submit"
        className="btn btn-success btn-lg px-4"
    >
        💰 Generate Payroll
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

export default AddPayroll;