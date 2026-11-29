import React, {
    useCallback,
    useEffect,
    useState
} from "react";

import {
    useNavigate,
    useParams
} from "react-router-dom";

import API from "../../services/api";
import Navbar from "../../components/Navbar";
import AdminSidebar from "../../components/AdminSidebar";


function EditPayroll() {

    console.log("EditPayroll Loaded");


    const { id } = useParams();

    const navigate = useNavigate();


    // =====================================================
    // PAYROLL
    // =====================================================

    const [payroll, setPayroll] = useState({

        month: "",
        year: "",
        basicSalary: "",
        allowances: "",
        deductions: "",
        netSalary: ""

    });


    // =====================================================
    // LOAD PAYROLL
    // =====================================================

    const loadPayroll = useCallback(async () => {

        try {

            const res =
                await API.get(
                    `/admin/payroll/${id}`
                );


            setPayroll({

                month:
                    res.data.month,

                year:
                    res.data.year,

                basicSalary:
                    res.data.basicSalary,

                allowances:
                    res.data.allowances,

                deductions:
                    res.data.deductions,

                netSalary:
                    res.data.netSalary

            });


        } catch (error) {

            console.log(error);

            alert(
                "Failed to load payroll"
            );

        }

    }, [id]);


    // =====================================================
    // LOAD PAYROLL WHEN PAGE OPENS
    // =====================================================

    useEffect(() => {

        loadPayroll();

    }, [loadPayroll]);


    // =====================================================
    // HANDLE INPUT CHANGE
    // =====================================================

    const handleChange = (e) => {

        const {
            name,
            value
        } = e.target;


        const updated = {

            ...payroll,

            [name]: value

        };


        // =================================================
        // CALCULATE NET SALARY
        // =================================================

        updated.netSalary =

            (Number(updated.basicSalary) || 0)

            +

            (Number(updated.allowances) || 0)

            -

            (Number(updated.deductions) || 0);


        setPayroll(
            updated
        );

    };


    // =====================================================
    // UPDATE PAYROLL
    // =====================================================

    const handleSubmit = async (e) => {

        e.preventDefault();


        try {

            await API.put(

                `/admin/payroll/${id}`,

                payroll

            );


            alert(
                "Payroll Updated Successfully"
            );


            navigate(
                "/admin/payroll"
            );


        } catch (error) {

            console.log(error);

            alert(
                "Update Failed"
            );

        }

    };


    // =====================================================
    // JSX
    // =====================================================

    return (

        <>

            <Navbar />


            <div className="d-flex">


                {/* =================================================
                    ADMIN SIDEBAR
                ================================================= */}

                <AdminSidebar />


                {/* =================================================
                    MAIN CONTENT
                ================================================= */}

                <div className="container-fluid p-4">


                    {/* =================================================
                        BREADCRUMB
                    ================================================= */}

                    <nav aria-label="breadcrumb">

                        <ol className="breadcrumb">

                            <li className="breadcrumb-item">
                                Dashboard
                            </li>

                            <li className="breadcrumb-item">
                                Payroll
                            </li>

                            <li className="breadcrumb-item active">
                                Edit Payroll
                            </li>

                        </ol>

                    </nav>


                    {/* =================================================
                        FORM
                    ================================================= */}

                    <div className="row justify-content-center">

                        <div className="col-lg-8">


                            <div className="card shadow-lg border-0">


                                {/* =================================================
                                    HEADER
                                ================================================= */}

                                <div
                                    className="card-header text-white"
                                    style={{
                                        background:
                                            "linear-gradient(90deg,#ffc107,#fd7e14)"
                                    }}
                                >

                                    <h3 className="mb-0">
                                        💰 Edit Payroll
                                    </h3>

                                    <small>
                                        Update employee payroll details
                                    </small>

                                </div>


                                {/* =================================================
                                    CARD BODY
                                ================================================= */}

                                <div className="card-body p-4">


                                    <form
                                        onSubmit={
                                            handleSubmit
                                        }
                                    >


                                        <div className="row">


                                            {/* =================================================
                                                MONTH
                                            ================================================= */}

                                            <div className="col-md-6 mb-4">

                                                <label className="form-label fw-bold">
                                                    Month
                                                </label>

                                                <input
                                                    type="text"
                                                    className="form-control form-control-lg"
                                                    name="month"
                                                    placeholder="Enter Month"
                                                    value={
                                                        payroll.month
                                                    }
                                                    onChange={
                                                        handleChange
                                                    }
                                                    required
                                                />

                                            </div>


                                            {/* =================================================
                                                YEAR
                                            ================================================= */}

                                            <div className="col-md-6 mb-4">

                                                <label className="form-label fw-bold">
                                                    Year
                                                </label>

                                                <input
                                                    type="number"
                                                    className="form-control form-control-lg"
                                                    name="year"
                                                    placeholder="Enter Year"
                                                    value={
                                                        payroll.year
                                                    }
                                                    onChange={
                                                        handleChange
                                                    }
                                                    required
                                                />

                                            </div>


                                            {/* =================================================
                                                BASIC SALARY
                                            ================================================= */}

                                            <div className="col-md-6 mb-4">

                                                <label className="form-label fw-bold">
                                                    Basic Salary
                                                </label>

                                                <input
                                                    type="number"
                                                    className="form-control form-control-lg"
                                                    name="basicSalary"
                                                    placeholder="Basic Salary"
                                                    value={
                                                        payroll.basicSalary
                                                    }
                                                    onChange={
                                                        handleChange
                                                    }
                                                    required
                                                />

                                            </div>


                                            {/* =================================================
                                                ALLOWANCES
                                            ================================================= */}

                                            <div className="col-md-6 mb-4">

                                                <label className="form-label fw-bold">
                                                    Allowances
                                                </label>

                                                <input
                                                    type="number"
                                                    className="form-control form-control-lg"
                                                    name="allowances"
                                                    placeholder="Allowances"
                                                    value={
                                                        payroll.allowances
                                                    }
                                                    onChange={
                                                        handleChange
                                                    }
                                                />

                                            </div>


                                            {/* =================================================
                                                DEDUCTIONS
                                            ================================================= */}

                                            <div className="col-md-6 mb-4">

                                                <label className="form-label fw-bold">
                                                    Deductions
                                                </label>

                                                <input
                                                    type="number"
                                                    className="form-control form-control-lg"
                                                    name="deductions"
                                                    placeholder="Deductions"
                                                    value={
                                                        payroll.deductions
                                                    }
                                                    onChange={
                                                        handleChange
                                                    }
                                                />

                                            </div>


                                            {/* =================================================
                                                NET SALARY
                                            ================================================= */}

                                            <div className="col-md-6 mb-4">

                                                <label className="form-label fw-bold">
                                                    Net Salary
                                                </label>

                                                <input
                                                    type="number"
                                                    className="form-control form-control-lg bg-light fw-bold text-success"
                                                    value={
                                                        payroll.netSalary
                                                    }
                                                    readOnly
                                                />

                                            </div>


                                        </div>


                                        <hr />


                                        {/* =================================================
                                            ACTION BUTTONS
                                        ================================================= */}

                                        <div className="d-flex justify-content-end mt-3">


                                            {/* UPDATE */}

                                            <button
                                                type="submit"
                                                className="btn btn-warning btn-lg me-3 px-4"
                                            >
                                                💾 Update Payroll
                                            </button>


                                            {/* CANCEL */}

                                            <button
                                                type="button"
                                                className="btn btn-outline-secondary btn-lg px-4"
                                                onClick={() =>
                                                    navigate(
                                                        "/admin/payroll"
                                                    )
                                                }
                                            >
                                                ❌ Cancel
                                            </button>


                                        </div>


                                    </form>


                                </div>


                            </div>


                        </div>

                    </div>


                </div>


            </div>

        </>

    );

}


export default EditPayroll;