import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../../services/api";

import Navbar from "../../components/Navbar";
import AdminSidebar from "../../components/AdminSidebar";
import ImageCropModal from "../../components/ImageCropModal";


function AddEmployee() {

    const navigate = useNavigate();


    // =====================================================
    // EMPLOYEE FORM
    // =====================================================

    const [employee, setEmployee] = useState({

        employeeCode: "",
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        gender: "",
        dob: "",
        address: "",
        joiningDate: "",

        departmentId: "",
        designationId: "",

        status: "ACTIVE",

        username: "",
        password: ""

    });


    // =====================================================
    // DEPARTMENT / DESIGNATION
    // =====================================================

    const [departments, setDepartments] =
        useState([]);

    const [designations, setDesignations] =
        useState([]);


    // =====================================================
    // PHOTO
    // =====================================================

    const [photo, setPhoto] =
        useState(null);

    const [photoPreview, setPhotoPreview] =
        useState(null);

    const [cropImage, setCropImage] =
        useState(null);


    // =====================================================
    // LOAD DATA
    // =====================================================

    useEffect(() => {

        loadDepartments();

        loadDesignations();

    }, []);


    // =====================================================
    // LOAD DEPARTMENTS
    // =====================================================

    const loadDepartments = async () => {

        try {

            const res =
                await API.get(
                    "/admin/departments"
                );

            setDepartments(
                res.data
            );

        } catch (error) {

            console.log(
                "Department error:",
                error
            );

        }

    };


    // =====================================================
    // LOAD DESIGNATIONS
    // =====================================================

    const loadDesignations = async () => {

        try {

            const res =
                await API.get(
                    "/admin/designations"
                );

            setDesignations(
                res.data
            );

        } catch (error) {

            console.log(
                "Designation error:",
                error
            );

        }

    };


    // =====================================================
    // HANDLE FORM CHANGE
    // =====================================================

    const handleChange = (e) => {

        setEmployee({

            ...employee,

            [e.target.name]:
                e.target.value

        });

    };


    // =====================================================
    // SELECT PHOTO
    // =====================================================

    const handlePhoto = (e) => {

        const file =
            e.target.files[0];


        if (!file) {

            return;

        }


        // Check image

        if (!file.type.startsWith("image/")) {

            alert(
                "Please select an image file."
            );

            return;

        }


        // Create temporary image URL

        const imageUrl =
            URL.createObjectURL(file);


        // Open crop modal

        setCropImage(
            imageUrl
        );

    };


    // =====================================================
    // AFTER CROP
    // =====================================================

    const handleCrop = (croppedFile) => {

        // Save cropped file

        setPhoto(
            croppedFile
        );


        // Create preview

        const previewUrl =
            URL.createObjectURL(
                croppedFile
            );


        setPhotoPreview(
            previewUrl
        );


        // Close crop modal

        setCropImage(
            null
        );

    };


    // =====================================================
    // CANCEL CROP
    // =====================================================

    const cancelCrop = () => {

        setCropImage(
            null
        );

    };


    // =====================================================
    // SAVE EMPLOYEE
    // =====================================================

    const saveEmployee = async (e) => {

        e.preventDefault();


        try {

            // ---------------------------------------------
            // SAVE EMPLOYEE INFORMATION
            // ---------------------------------------------

            const res =
                await API.post(
                    "/admin/employees",
                    employee
                );


            // ---------------------------------------------
            // UPLOAD CROPPED PHOTO
            // ---------------------------------------------

            if (photo) {

                const formData =
                    new FormData();


                formData.append(
                    "file",
                    photo
                );


                await API.post(

                    `/admin/employees/${res.data.id}/upload-photo`,

                    formData,

                    {
                        headers: {
                            "Content-Type":
                                "multipart/form-data"
                        }
                    }

                );

            }


            // ---------------------------------------------
            // SUCCESS
            // ---------------------------------------------

            alert(
                "Employee Added Successfully"
            );


            navigate(
                "/admin/employees"
            );


        } catch (error) {

            console.log(
                "Add employee error:",
                error
            );


            alert(
                error.response?.data ||
                "Failed to Add Employee"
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


                <AdminSidebar />


                <div className="container-fluid p-4">



                    <div className="row justify-content-center">

                        <div className="col-lg-10">


                            <div className="card shadow-lg border-0">


                                {/* HEADER */}

                                <div
                                    className="card-header text-white"
                                    style={{
                                        background:
                                            "linear-gradient(90deg,#0d6efd,#6610f2)"
                                    }}
                                >

                                    <h3 className="mb-0">
                                        👨‍💼 Add New Employee
                                    </h3>

                                    <small>
                                        Fill employee information to create a new account
                                    </small>

                                </div>


                                <div className="card-body p-4">


                                    <form
                                        onSubmit={
                                            saveEmployee
                                        }
                                    >


                                        <div className="row">


                                            {/* =================================================
                                                PERSONAL INFORMATION
                                            ================================================= */}

                                            <div className="col-12">

                                                <h4 className="text-primary mb-3">
                                                    👤 Personal Information
                                                </h4>

                                                <hr />

                                            </div>


                                            {/* EMPLOYEE CODE */}

                                            <div className="col-md-6 mb-3">

                                                <label className="form-label fw-bold">
                                                    Employee Code
                                                </label>

                                                <input
                                                    type="text"
                                                    className="form-control form-control-lg"
                                                    name="employeeCode"
                                                    placeholder="Enter Employee Code"
                                                    value={
                                                        employee.employeeCode
                                                    }
                                                    onChange={
                                                        handleChange
                                                    }
                                                    required
                                                />

                                            </div>


                                            {/* FIRST NAME */}

                                            <div className="col-md-6 mb-3">

                                                <label className="form-label fw-bold">
                                                    First Name
                                                </label>

                                                <input
                                                    type="text"
                                                    className="form-control form-control-lg"
                                                    name="firstName"
                                                    placeholder="Enter First Name"
                                                    value={
                                                        employee.firstName
                                                    }
                                                    onChange={
                                                        handleChange
                                                    }
                                                    required
                                                />

                                            </div>


                                            {/* LAST NAME */}

                                            <div className="col-md-6 mb-3">

                                                <label className="form-label fw-bold">
                                                    Last Name
                                                </label>

                                                <input
                                                    type="text"
                                                    className="form-control form-control-lg"
                                                    name="lastName"
                                                    placeholder="Enter Last Name"
                                                    value={
                                                        employee.lastName
                                                    }
                                                    onChange={
                                                        handleChange
                                                    }
                                                    required
                                                />

                                            </div>


                                            {/* EMAIL */}

                                            <div className="col-md-6 mb-3">

                                                <label className="form-label fw-bold">
                                                    Email Address
                                                </label>

                                                <input
                                                    type="email"
                                                    className="form-control form-control-lg"
                                                    name="email"
                                                    placeholder="Enter Email"
                                                    value={
                                                        employee.email
                                                    }
                                                    onChange={
                                                        handleChange
                                                    }
                                                    required
                                                />

                                            </div>


                                            {/* PHONE */}

                                            <div className="col-md-6 mb-3">

                                                <label className="form-label fw-bold">
                                                    Phone Number
                                                </label>

                                                <input
                                                    type="text"
                                                    className="form-control form-control-lg"
                                                    name="phone"
                                                    placeholder="Enter Phone Number"
                                                    value={
                                                        employee.phone
                                                    }
                                                    onChange={
                                                        handleChange
                                                    }
                                                />

                                            </div>


                                            {/* GENDER */}

                                            <div className="col-md-6 mb-3">

                                                <label className="form-label fw-bold">
                                                    Gender
                                                </label>

                                                <select
                                                    className="form-select form-select-lg"
                                                    name="gender"
                                                    value={
                                                        employee.gender
                                                    }
                                                    onChange={
                                                        handleChange
                                                    }
                                                >

                                                    <option value="">
                                                        Select Gender
                                                    </option>

                                                    <option value="Male">
                                                        Male
                                                    </option>

                                                    <option value="Female">
                                                        Female
                                                    </option>

                                                </select>

                                            </div>


                                            {/* DOB */}

                                            <div className="col-md-6 mb-3">

                                                <label className="form-label fw-bold">
                                                    Date of Birth
                                                </label>

                                                <input
                                                    type="date"
                                                    className="form-control form-control-lg"
                                                    name="dob"
                                                    value={
                                                        employee.dob
                                                    }
                                                    onChange={
                                                        handleChange
                                                    }
                                                />

                                            </div>


                                            {/* JOINING DATE */}

                                            <div className="col-md-6 mb-3">

                                                <label className="form-label fw-bold">
                                                    Joining Date
                                                </label>

                                                <input
                                                    type="date"
                                                    className="form-control form-control-lg"
                                                    name="joiningDate"
                                                    value={
                                                        employee.joiningDate
                                                    }
                                                    onChange={
                                                        handleChange
                                                    }
                                                />

                                            </div>


                                            {/* ADDRESS */}

                                            <div className="col-12 mb-4">

                                                <label className="form-label fw-bold">
                                                    Address
                                                </label>

                                                <textarea
                                                    className="form-control"
                                                    rows="3"
                                                    name="address"
                                                    placeholder="Enter Full Address"
                                                    value={
                                                        employee.address
                                                    }
                                                    onChange={
                                                        handleChange
                                                    }
                                                />

                                            </div>


                                            {/* =================================================
                                                JOB INFORMATION
                                            ================================================= */}

                                            <div className="col-12 mt-3">

                                                <h4 className="text-primary mb-3">
                                                    🏢 Job Information
                                                </h4>

                                                <hr />

                                            </div>


                                            {/* DEPARTMENT */}

                                            <div className="col-md-6 mb-3">

                                                <label className="form-label fw-bold">
                                                    Department
                                                </label>

                                                <select
                                                    className="form-select form-select-lg"
                                                    name="departmentId"
                                                    value={
                                                        employee.departmentId
                                                    }
                                                    onChange={
                                                        handleChange
                                                    }
                                                    required
                                                >

                                                    <option value="">
                                                        Select Department
                                                    </option>

                                                    {departments.map(
                                                        (dep) => (

                                                            <option
                                                                key={
                                                                    dep.id
                                                                }
                                                                value={
                                                                    dep.id
                                                                }
                                                            >
                                                                {
                                                                    dep.departmentName
                                                                }
                                                            </option>

                                                        )
                                                    )}

                                                </select>

                                            </div>


                                            {/* DESIGNATION */}

                                            <div className="col-md-6 mb-3">

                                                <label className="form-label fw-bold">
                                                    Designation
                                                </label>

                                                <select
                                                    className="form-select form-select-lg"
                                                    name="designationId"
                                                    value={
                                                        employee.designationId
                                                    }
                                                    onChange={
                                                        handleChange
                                                    }
                                                    required
                                                >

                                                    <option value="">
                                                        Select Designation
                                                    </option>

                                                    {designations.map(
                                                        (des) => (

                                                            <option
                                                                key={
                                                                    des.id
                                                                }
                                                                value={
                                                                    des.id
                                                                }
                                                            >
                                                                {
                                                                    des.designationName
                                                                }
                                                            </option>

                                                        )
                                                    )}

                                                </select>

                                            </div>


                                            {/* STATUS */}

                                            <div className="col-md-6 mb-3">

                                                <label className="form-label fw-bold">
                                                    Status
                                                </label>

                                                <select
                                                    className="form-select form-select-lg"
                                                    name="status"
                                                    value={
                                                        employee.status
                                                    }
                                                    onChange={
                                                        handleChange
                                                    }
                                                >

                                                    <option value="ACTIVE">
                                                        ACTIVE
                                                    </option>

                                                    <option value="INACTIVE">
                                                        INACTIVE
                                                    </option>

                                                </select>

                                            </div>


                                            {/* =================================================
                                                EMPLOYEE PHOTO
                                            ================================================= */}

                                            <div className="col-md-6 mb-3">

                                                <label className="form-label fw-bold">
                                                    Employee Photo
                                                </label>


                                                <input
                                                    type="file"
                                                    className="form-control"
                                                    accept="image/*"
                                                    onChange={
                                                        handlePhoto
                                                    }
                                                />


                                                <small className="text-muted">
                                                    Select a photo to adjust and crop it.
                                                </small>


                                                {/* PHOTO PREVIEW */}

                                                {photoPreview && (

                                                    <div className="mt-3">

                                                        <img
                                                            src={
                                                                photoPreview
                                                            }
                                                            alt="Employee Preview"
                                                            className="rounded-circle border shadow"
                                                            width="130"
                                                            height="130"
                                                            style={{
                                                                objectFit:
                                                                    "cover"
                                                            }}
                                                        />


                                                        <div className="mt-2">

                                                            <button
                                                                type="button"
                                                                className="btn btn-outline-primary btn-sm"
                                                                onClick={() =>
                                                                    setCropImage(
                                                                        photoPreview
                                                                    )
                                                                }
                                                            >
                                                                ✂️ Adjust Photo
                                                            </button>

                                                        </div>

                                                    </div>

                                                )}

                                            </div>


                                            {/* =================================================
                                                LOGIN CREDENTIALS
                                            ================================================= */}

                                            <div className="col-12 mt-3">

                                                <h4 className="text-primary mb-3">
                                                    🔐 Login Credentials
                                                </h4>

                                                <hr />

                                            </div>


                                            {/* USERNAME */}

                                            <div className="col-md-6 mb-3">

                                                <label className="form-label fw-bold">
                                                    Username
                                                </label>

                                                <input
                                                    type="text"
                                                    className="form-control form-control-lg"
                                                    name="username"
                                                    placeholder="Enter Username"
                                                    value={
                                                        employee.username
                                                    }
                                                    onChange={
                                                        handleChange
                                                    }
                                                    required
                                                />

                                            </div>


                                            {/* PASSWORD */}

                                            <div className="col-md-6 mb-3">

                                                <label className="form-label fw-bold">
                                                    Password
                                                </label>

                                                <input
                                                    type="password"
                                                    className="form-control form-control-lg"
                                                    name="password"
                                                    placeholder="Enter Password"
                                                    value={
                                                        employee.password
                                                    }
                                                    onChange={
                                                        handleChange
                                                    }
                                                    required
                                                />

                                            </div>


                                        </div>


                                        <hr className="mt-4" />


                                        {/* BUTTONS */}

                                        <div className="d-flex justify-content-end">

                                            <button
                                                type="button"
                                                className="btn btn-outline-secondary btn-lg me-3 px-4"
                                                onClick={() =>
                                                    navigate(
                                                        "/admin/employees"
                                                    )
                                                }
                                            >
                                                ❌ Cancel
                                            </button>


                                            <button
                                                type="submit"
                                                className="btn btn-success btn-lg px-4"
                                            >
                                                💾 Save Employee
                                            </button>

                                        </div>


                                    </form>


                                </div>

                            </div>

                        </div>

                    </div>


                </div>

            </div>


            {/* =================================================
                IMAGE CROP MODAL
            ================================================= */}

            {cropImage && (

                <ImageCropModal
                    image={cropImage}
                    onCancel={
                        cancelCrop
                    }
                    onCrop={
                        handleCrop
                    }
                />

            )}

        </>

    );

}


export default AddEmployee;