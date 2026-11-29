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
import ImageCropModal from "../../components/ImageCropModal";


function EditEmployee() {

    const { id } = useParams();

    const navigate = useNavigate();


    // =====================================================
    // DEPARTMENTS / DESIGNATIONS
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
    // EMPLOYEE
    // =====================================================

    const [employee, setEmployee] =
        useState({

            employeeCode: "",
            firstName: "",
            lastName: "",
            email: "",
            phone: "",
            gender: "",
            dob: "",
            address: "",
            joiningDate: "",

            department: {
                id: ""
            },

            designation: {
                id: ""
            },

            status: ""

        });


    // =====================================================
    // LOAD EMPLOYEE
    // =====================================================

    const loadEmployee = useCallback(async () => {

        try {

            const res =
                await API.get(
                    `/admin/employees/${id}`
                );


            setEmployee(
                res.data
            );


        } catch (error) {

            console.log(
                "Employee loading error:",
                error
            );

            alert(
                "Unable to load employee."
            );

        }

    }, [id]);


    // =====================================================
    // LOAD DEPARTMENTS
    // =====================================================

    const loadDepartments = useCallback(async () => {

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

    }, []);


    // =====================================================
    // LOAD DESIGNATIONS
    // =====================================================

    const loadDesignations = useCallback(async () => {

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

    }, []);


    // =====================================================
    // LOAD ALL DATA WHEN PAGE OPENS
    // =====================================================

    useEffect(() => {

        loadEmployee();

        loadDepartments();

        loadDesignations();

    }, [
        loadEmployee,
        loadDepartments,
        loadDesignations
    ]);


    // =====================================================
    // HANDLE FORM CHANGE
    // =====================================================

    const handleChange = (e) => {

        const {
            name,
            value
        } = e.target;


        // Department

        if (name === "department") {

            setEmployee({

                ...employee,

                department: {
                    id: value
                }

            });


        }

        // Designation

        else if (name === "designation") {

            setEmployee({

                ...employee,

                designation: {
                    id: value
                }

            });


        }

        // Other fields

        else {

            setEmployee({

                ...employee,

                [name]: value

            });

        }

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

        if (
            !file.type.startsWith(
                "image/"
            )
        ) {

            alert(
                "Please select an image file."
            );

            return;

        }


        // Create temporary URL

        const imageUrl =
            URL.createObjectURL(
                file
            );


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


        // Preview cropped image

        const previewUrl =
            URL.createObjectURL(
                croppedFile
            );


        setPhotoPreview(
            previewUrl
        );


        // Close modal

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
    // UPLOAD PHOTO
    // =====================================================

    const uploadPhoto = async (
        employeeId
    ) => {

        if (!photo) {

            return;

        }


        const formData =
            new FormData();


        formData.append(
            "file",
            photo
        );


        await API.post(

            `/admin/employees/${employeeId}/upload-photo`,

            formData,

            {
                headers: {
                    "Content-Type":
                        "multipart/form-data"
                }
            }

        );

    };


    // =====================================================
    // UPDATE EMPLOYEE
    // =====================================================

    const updateEmployee = async (e) => {

        e.preventDefault();


        try {

            // ---------------------------------------------
            // UPDATE EMPLOYEE INFORMATION
            // ---------------------------------------------

            await API.put(
                `/admin/employees/${id}`,
                employee
            );


            // ---------------------------------------------
            // UPLOAD NEW CROPPED PHOTO
            // ---------------------------------------------

            await uploadPhoto(
                id
            );


            // ---------------------------------------------
            // SUCCESS
            // ---------------------------------------------

            alert(
                "Employee Updated Successfully"
            );


            navigate(
                "/admin/employees"
            );


        } catch (error) {

            console.log(
                "Update employee error:",
                error
            );


            alert(
                error.response?.data ||
                "Failed to Update Employee"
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
                                Employees
                            </li>

                            <li className="breadcrumb-item active">
                                Edit Employee
                            </li>

                        </ol>

                    </nav>


                    {/* =================================================
                        FORM CARD
                    ================================================= */}

                    <div className="row justify-content-center">

                        <div className="col-lg-10">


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
                                        👨‍💼 Edit Employee
                                    </h3>

                                    <small>
                                        Update employee details
                                    </small>

                                </div>


                                {/* =================================================
                                    CARD BODY
                                ================================================= */}

                                <div className="card-body p-4">


                                    <form
                                        onSubmit={
                                            updateEmployee
                                        }
                                    >


                                        <div className="row">


                                            {/* =================================================
                                                PERSONAL INFORMATION
                                            ================================================= */}

                                            <div className="col-12">

                                                <h4 className="text-warning mb-3">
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
                                                    value={
                                                        employee.employeeCode
                                                    }
                                                    onChange={
                                                        handleChange
                                                    }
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
                                                    value={
                                                        employee.firstName
                                                    }
                                                    onChange={
                                                        handleChange
                                                    }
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
                                                    value={
                                                        employee.lastName
                                                    }
                                                    onChange={
                                                        handleChange
                                                    }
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
                                                    value={
                                                        employee.email
                                                    }
                                                    onChange={
                                                        handleChange
                                                    }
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

                                                <h4 className="text-warning mb-3">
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
                                                    name="department"
                                                    value={
                                                        employee.department?.id ||
                                                        ""
                                                    }
                                                    onChange={
                                                        handleChange
                                                    }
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
                                                    name="designation"
                                                    value={
                                                        employee.designation?.id ||
                                                        ""
                                                    }
                                                    onChange={
                                                        handleChange
                                                    }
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
                                                    Select a photo to adjust
                                                    and crop it.
                                                </small>


                                                {/* CROPPED PHOTO PREVIEW */}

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


                                        </div>


                                        <hr className="mt-4" />


                                        {/* =================================================
                                            ACTION BUTTONS
                                        ================================================= */}

                                        <div className="d-flex justify-content-end">


                                            {/* CANCEL */}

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


                                            {/* UPDATE */}

                                            <button
                                                type="submit"
                                                className="btn btn-warning btn-lg px-4"
                                            >
                                                💾 Update Employee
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
                    image={
                        cropImage
                    }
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


export default EditEmployee;