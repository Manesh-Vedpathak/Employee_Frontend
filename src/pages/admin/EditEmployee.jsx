import React, { useCallback, useEffect, useState } from "react";

import { useNavigate, useParams } from "react-router-dom";

import API from "../../services/api";

import Navbar from "../../components/Navbar";
import AdminSidebar from "../../components/AdminSidebar";
import ImageCropModal from "../../components/ImageCropModal";

function EditEmployee() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [departments, setDepartments] = useState([]);
    const [designations, setDesignations] = useState([]);

    const [photo, setPhoto] = useState(null);
    const [photoPreview, setPhotoPreview] = useState(null);
    const [cropImage, setCropImage] = useState(null);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [imageError, setImageError] = useState(false);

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
        department: { id: "" },
        designation: { id: "" },
        status: "ACTIVE",
        photo: null
    });

    // ==========================================
    // LOAD EMPLOYEE
    // ==========================================

    const loadEmployee = useCallback(async () => {

        try {

            setLoading(true);

            const response = await API.get(
                `/admin/employees/${id}`
            );

            setEmployee(response.data);

            setPhoto(null);
            setImageError(false);

        } catch (error) {

            console.error("Employee loading error:", error);

            alert("Unable to load employee.");

        } finally {

            setLoading(false);

        }

    }, [id]);

    // ==========================================
    // LOAD DEPARTMENTS
    // ==========================================

    const loadDepartments = useCallback(async () => {

        try {

            const response = await API.get("/admin/departments");

            setDepartments(response.data);

        } catch (error) {

            console.error("Department error:", error);

        }

    }, []);

    // ==========================================
    // LOAD DESIGNATIONS
    // ==========================================

    const loadDesignations = useCallback(async () => {

        try {

            const response = await API.get("/admin/designations");

            setDesignations(response.data);

        } catch (error) {

            console.error("Designation error:", error);

        }

    }, []);

    useEffect(() => {

        loadEmployee();
        loadDepartments();
        loadDesignations();

    }, [loadEmployee, loadDepartments, loadDesignations]);

    // ==========================================
    // HANDLE FORM CHANGE
    // ==========================================

    const handleChange = (e) => {

        const { name, value } = e.target;

        if (name === "department") {

            setEmployee(prev => ({
                ...prev,
                department: { id: value }
            }));

        } else if (name === "designation") {

            setEmployee(prev => ({
                ...prev,
                designation: { id: value }
            }));

        } else {

            setEmployee(prev => ({
                ...prev,
                [name]: value
            }));

        }
    };

    // ==========================================
    // SELECT PHOTO
    // ==========================================

    const handlePhoto = (e) => {

        const file = e.target.files?.[0];

        if (!file) return;

        if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {

            alert("Only JPG, PNG and WEBP images are allowed.");

            e.target.value = "";

            return;
        }

        if (file.size > 5 * 1024 * 1024) {

            alert("Image size must not exceed 5 MB.");

            e.target.value = "";

            return;
        }

        const imageUrl = URL.createObjectURL(file);

        setCropImage(imageUrl);

        e.target.value = "";
    };

    // ==========================================
    // AFTER CROP
    // ==========================================

    const handleCrop = (croppedFile) => {

        if (!croppedFile) return;

        if (photoPreview) {
            URL.revokeObjectURL(photoPreview);
        }

        setPhoto(croppedFile);

        const previewUrl = URL.createObjectURL(croppedFile);

        setPhotoPreview(previewUrl);

        setImageError(false);

        if (cropImage) {
            URL.revokeObjectURL(cropImage);
        }

        setCropImage(null);
    };

    const cancelCrop = () => {

        if (cropImage) {
            URL.revokeObjectURL(cropImage);
        }

        setCropImage(null);
    };

    // ==========================================
    // UPLOAD PHOTO
    // ==========================================

    const uploadPhoto = async () => {

        if (!photo) return;

        const formData = new FormData();

        formData.append("file", photo);

        await API.post(
            `/admin/employees/${id}/upload-photo`,
            formData
        );
    };

    // ==========================================
    // UPDATE EMPLOYEE
    // ==========================================

    const updateEmployee = async (e) => {

        e.preventDefault();

        if (saving) return;

        try {

            setSaving(true);

            // Do not send photo fields in the regular
            // employee update request.
            // The dedicated upload endpoint handles photos.

            const updateData = {
                employeeCode: employee.employeeCode,
                firstName: employee.firstName,
                lastName: employee.lastName,
                email: employee.email,
                phone: employee.phone,
                gender: employee.gender,
                dob: employee.dob,
                address: employee.address,
                joiningDate: employee.joiningDate,
                department: {
                    id: employee.department?.id
                },
                designation: {
                    id: employee.designation?.id
                },
                status: employee.status
            };

            await API.put(
                `/admin/employees/${id}`,
                updateData
            );

            // Upload only if a new photo was selected.

            if (photo) {
                await uploadPhoto();
            }

            alert("Employee updated successfully!");

            navigate("/admin/employees");

        } catch (error) {

            console.error("Update employee error:", error);

            const message =
                error.response?.data?.message ||
                error.response?.data ||
                error.message;

            alert(
                typeof message === "string"
                    ? message
                    : "Failed to update employee."
            );

        } finally {

            setSaving(false);

        }
    };

    // ==========================================
    // PHOTO URL
    // ==========================================

    const currentPhoto = employee.photo;

    const hasCurrentPhoto =
        typeof currentPhoto === "string" &&
        /^https?:\/\//i.test(currentPhoto);

    // ==========================================
    // INITIALS
    // ==========================================

    const initials = (
        `${employee.firstName || ""} ${employee.lastName || ""}`
    )
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .map(name => name.charAt(0))
        .join("")
        .substring(0, 2)
        .toUpperCase();

    // ==========================================
    // UI
    // ==========================================

    return (
        <>
            <Navbar />

            <div className="d-flex">

                <AdminSidebar />

                <div className="container-fluid p-4">

                    <nav aria-label="breadcrumb">
                        <ol className="breadcrumb">
                            <li className="breadcrumb-item">Dashboard</li>
                            <li className="breadcrumb-item">Employees</li>
                            <li className="breadcrumb-item active">
                                Edit Employee
                            </li>
                        </ol>
                    </nav>

                    {loading ? (

                        <div className="text-center p-5">
                            <div className="spinner-border text-primary"></div>
                            <p className="mt-3">Loading employee...</p>
                        </div>

                    ) : (

                        <div className="row justify-content-center">

                            <div className="col-lg-10">

                                <div className="card shadow-lg border-0">

                                    <div
                                        className="card-header text-white"
                                        style={{
                                            background: "linear-gradient(90deg,#ffc107,#fd7e14)"
                                        }}
                                    >
                                        <h3 className="mb-0">👨‍💼 Edit Employee</h3>
                                        <small>Update employee information and photo</small>
                                    </div>

                                    <div className="card-body p-4">

                                        <form onSubmit={updateEmployee}>

                                            {/* EMPLOYEE PHOTO */}

                                            <div className="text-center mb-4">

                                                {photoPreview ? (

                                                    <img
                                                        src={photoPreview}
                                                        alt="New Employee"
                                                        width="150"
                                                        height="150"
                                                        className="rounded-circle border border-3 border-primary shadow"
                                                        style={{ objectFit: "cover" }}
                                                    />

                                                ) : hasCurrentPhoto && !imageError ? (

                                                    <img
                                                        key={currentPhoto}
                                                        src={currentPhoto}
                                                        alt="Employee"
                                                        width="150"
                                                        height="150"
                                                        className="rounded-circle border border-3 border-primary shadow"
                                                        style={{ objectFit: "cover" }}
                                                        onError={() => setImageError(true)}
                                                    />

                                                ) : (

                                                    <div
                                                        className="rounded-circle border border-3 border-secondary bg-light d-inline-flex justify-content-center align-items-center"
                                                        style={{
                                                            width: "150px",
                                                            height: "150px",
                                                            fontSize: "40px",
                                                            fontWeight: "bold",
                                                            color: "#0d6efd"
                                                        }}
                                                    >
                                                        {initials || "EM"}
                                                    </div>

                                                )}

                                                <div className="mt-3">

                                                    <label className="form-label fw-bold">
                                                        Change Employee Photo
                                                    </label>

                                                    <input
                                                        type="file"
                                                        className="form-control"
                                                        accept="image/jpeg,image/png,image/webp"
                                                        onChange={handlePhoto}
                                                    />

                                                    <small className="text-muted">
                                                        JPG, PNG or WEBP. Maximum 5 MB.
                                                    </small>

                                                </div>

                                                {photoPreview && (
                                                    <button
                                                        type="button"
                                                        className="btn btn-outline-primary btn-sm mt-2"
                                                        onClick={() => setCropImage(photoPreview)}
                                                    >
                                                        ✂️ Adjust Photo
                                                    </button>
                                                )}

                                            </div>

                                            <hr />

                                            <h4 className="text-primary mb-3">
                                                👤 Personal Information
                                            </h4>

                                            <div className="row">

                                                {[
                                                    ["Employee Code", "employeeCode"],
                                                    ["First Name", "firstName"],
                                                    ["Last Name", "lastName"],
                                                    ["Email Address", "email"],
                                                    ["Phone Number", "phone"]
                                                ].map(([label, name]) => (

                                                    <div className="col-md-6 mb-3" key={name}>
                                                        <label className="form-label fw-bold">
                                                            {label}
                                                        </label>

                                                        <input
                                                            type={name === "email" ? "email" : "text"}
                                                            className="form-control form-control-lg"
                                                            name={name}
                                                            value={employee[name] || ""}
                                                            onChange={handleChange}
                                                        />
                                                    </div>

                                                ))}

                                                <div className="col-md-6 mb-3">
                                                    <label className="form-label fw-bold">Gender</label>
                                                    <select
                                                        className="form-select form-select-lg"
                                                        name="gender"
                                                        value={employee.gender || ""}
                                                        onChange={handleChange}
                                                    >
                                                        <option value="">Select Gender</option>
                                                        <option value="Male">Male</option>
                                                        <option value="Female">Female</option>
                                                    </select>
                                                </div>

                                                <div className="col-md-6 mb-3">
                                                    <label className="form-label fw-bold">Date of Birth</label>
                                                    <input
                                                        type="date"
                                                        className="form-control form-control-lg"
                                                        name="dob"
                                                        value={employee.dob || ""}
                                                        onChange={handleChange}
                                                    />
                                                </div>

                                                <div className="col-md-6 mb-3">
                                                    <label className="form-label fw-bold">Joining Date</label>
                                                    <input
                                                        type="date"
                                                        className="form-control form-control-lg"
                                                        name="joiningDate"
                                                        value={employee.joiningDate || ""}
                                                        onChange={handleChange}
                                                    />
                                                </div>

                                                <div className="col-12 mb-4">
                                                    <label className="form-label fw-bold">Address</label>
                                                    <textarea
                                                        className="form-control"
                                                        rows="3"
                                                        name="address"
                                                        value={employee.address || ""}
                                                        onChange={handleChange}
                                                    />
                                                </div>

                                            </div>

                                            <hr />

                                            <h4 className="text-primary mb-3">
                                                🏢 Job Information
                                            </h4>

                                            <div className="row">

                                                <div className="col-md-6 mb-3">
                                                    <label className="form-label fw-bold">Department</label>
                                                    <select
                                                        className="form-select form-select-lg"
                                                        name="department"
                                                        value={employee.department?.id || ""}
                                                        onChange={handleChange}
                                                    >
                                                        <option value="">Select Department</option>
                                                        {departments.map(dep => (
                                                            <option key={dep.id} value={dep.id}>
                                                                {dep.departmentName}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>

                                                <div className="col-md-6 mb-3">
                                                    <label className="form-label fw-bold">Designation</label>
                                                    <select
                                                        className="form-select form-select-lg"
                                                        name="designation"
                                                        value={employee.designation?.id || ""}
                                                        onChange={handleChange}
                                                    >
                                                        <option value="">Select Designation</option>
                                                        {designations.map(des => (
                                                            <option key={des.id} value={des.id}>
                                                                {des.designationName}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>

                                                <div className="col-md-6 mb-3">
                                                    <label className="form-label fw-bold">Status</label>
                                                    <select
                                                        className="form-select form-select-lg"
                                                        name="status"
                                                        value={employee.status || "ACTIVE"}
                                                        onChange={handleChange}
                                                    >
                                                        <option value="ACTIVE">ACTIVE</option>
                                                        <option value="INACTIVE">INACTIVE</option>
                                                    </select>
                                                </div>

                                            </div>

                                            <hr />

                                            <div className="d-flex justify-content-end">

                                                <button
                                                    type="button"
                                                    className="btn btn-outline-secondary btn-lg me-3"
                                                    disabled={saving}
                                                    onClick={() => navigate("/admin/employees")}
                                                >
                                                    Cancel
                                                </button>

                                                <button
                                                    type="submit"
                                                    className="btn btn-warning btn-lg"
                                                    disabled={saving}
                                                >
                                                    {saving ? "Updating..." : "💾 Update Employee"}
                                                </button>

                                            </div>

                                        </form>

                                    </div>
                                </div>
                            </div>
                        </div>

                    )}

                </div>
            </div>

            {cropImage && (
                <ImageCropModal
                    image={cropImage}
                    onCancel={cancelCrop}
                    onCrop={handleCrop}
                />
            )}
        </>
    );
}

export default EditEmployee;