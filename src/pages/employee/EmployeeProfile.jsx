import { useEffect, useState } from "react";

import Navbar from "../../components/Navbar";
import EmployeeSidebar from "../../components/EmployeeSidebar";
import ImageCropModal from "../../components/ImageCropModal";

import API from "../../services/api";

function EmployeeProfile() {

    const [employee, setEmployee] = useState({});

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

    const [imageError, setImageError] = useState(false);

    const [photo, setPhoto] = useState(null);

    const [photoPreview, setPhotoPreview] = useState(null);

    const [cropImage, setCropImage] = useState(null);

    // ==========================================
    // LOAD EMPLOYEE PROFILE
    // ==========================================

    useEffect(() => {

        loadProfile();

        return () => {

            if (photoPreview) {
                URL.revokeObjectURL(photoPreview);
            }

            if (cropImage) {
                URL.revokeObjectURL(cropImage);
            }
        };

        // Initial profile loading only.

    }, []);

    const loadProfile = async () => {

        try {

            setLoading(true);

            const response = await API.get("/employee/profile");

            setEmployee(response.data);

            setImageError(false);

        } catch (error) {

            console.error("Employee profile error:", error);

        } finally {

            setLoading(false);

        }
    };

    // ==========================================
    // PHOTO SELECTION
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
    // AFTER IMAGE CROP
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

    // ==========================================
    // CANCEL CROP
    // ==========================================

    const cancelCrop = () => {

        if (cropImage) {
            URL.revokeObjectURL(cropImage);
        }

        setCropImage(null);
    };

    // ==========================================
    // UPLOAD EMPLOYEE PROFILE PHOTO
    // ==========================================

    const uploadProfilePhoto = async () => {

        if (!photo) {

            alert("Please select an employee photo.");

            return;
        }

        try {

            setSaving(true);

            const formData = new FormData();

            formData.append("file", photo);

            const response = await API.post(
                "/employee/profile/photo",
                formData
            );

            // Update profile immediately with backend response.

            setEmployee(response.data);

            setPhoto(null);

            if (photoPreview) {
                URL.revokeObjectURL(photoPreview);
            }

            setPhotoPreview(null);

            setImageError(false);

            alert("Profile photo updated successfully!");

        } catch (error) {

            console.error("Profile photo upload error:", error);

            const message =
                error.response?.data?.message ||
                error.response?.data ||
                error.message;

            alert(
                typeof message === "string"
                    ? message
                    : "Unable to upload profile photo."
            );

        } finally {

            setSaving(false);

        }
    };

    // ==========================================
    // PHOTO URL
    // ==========================================

    const photoUrl =
        typeof employee.photo === "string" &&
        /^https?:\/\//i.test(employee.photo)
            ? employee.photo
            : null;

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
    // DISPLAY PHOTO
    // ==========================================

    const displayPhoto = photoPreview || (
        photoUrl && !imageError
            ? photoUrl
            : null
    );

    // ==========================================
    // UI
    // ==========================================

    return (
        <>
            <Navbar />

            <div className="d-flex">

                <EmployeeSidebar />

                <div className="container-fluid p-4">

                    <div className="row justify-content-center">

                        <div className="col-lg-10">

                            <div className="card shadow-lg border-0">

                                {/* HEADER */}

                                <div
                                    className="card-header text-white"
                                    style={{
                                        background: "linear-gradient(90deg,#0d6efd,#6610f2)",
                                        padding: "22px"
                                    }}
                                >

                                    <h3 className="mb-1">
                                        👤 Employee Profile
                                    </h3>

                                    <small>
                                        Your personal information and job details
                                    </small>

                                </div>

                                <div className="card-body p-4">

                                    {loading ? (

                                        <div className="text-center p-5">

                                            <div className="spinner-border text-primary"></div>

                                            <p className="mt-3">
                                                Loading employee profile...
                                            </p>

                                        </div>

                                    ) : (

                                        <>

                                            {/* ==================================
                                                EMPLOYEE PHOTO
                                            ================================== */}

                                            <div className="text-center mb-5">

                                                {displayPhoto ? (

                                                    <img
                                                        key={displayPhoto}
                                                        src={displayPhoto}
                                                        alt="Employee Profile"
                                                        width="170"
                                                        height="170"
                                                        loading="eager"
                                                        onError={() => {
                                                            if (!photoPreview) {
                                                                setImageError(true);
                                                            }
                                                        }}
                                                        className="rounded-circle shadow border border-4 border-primary"
                                                        style={{
                                                            width: "170px",
                                                            height: "170px",
                                                            objectFit: "cover",
                                                            objectPosition: "center",
                                                            background: "#f1f5f9"
                                                        }}
                                                    />

                                                ) : (

                                                    <div
                                                        className="rounded-circle bg-light border border-3 border-secondary d-inline-flex justify-content-center align-items-center shadow"
                                                        style={{
                                                            width: "170px",
                                                            height: "170px",
                                                            fontSize: "48px",
                                                            fontWeight: "700",
                                                            color: "#0d6efd"
                                                        }}
                                                    >
                                                        {initials || "👤"}
                                                    </div>

                                                )}

                                                <h3 className="mt-3 mb-1">
                                                    {employee.firstName} {employee.lastName}
                                                </h3>

                                                <span className="badge bg-primary fs-6">
                                                    {employee.designation?.designationName || "Employee"}
                                                </span>

                                                {/* PHOTO UPLOAD */}

                                                <div className="mt-4">

                                                    <label className="form-label fw-bold">
                                                        Update Profile Photo
                                                    </label>

                                                    <input
                                                        type="file"
                                                        className="form-control mx-auto"
                                                        style={{ maxWidth: "350px" }}
                                                        accept="image/jpeg,image/png,image/webp"
                                                        onChange={handlePhoto}
                                                        disabled={saving}
                                                    />

                                                    <small className="text-muted d-block mt-2">
                                                        Select a photo from your phone or laptop.
                                                        JPG, PNG or WEBP. Maximum 5 MB.
                                                    </small>

                                                    {photoPreview && (

                                                        <div className="mt-3">

                                                            <button
                                                                type="button"
                                                                className="btn btn-outline-primary me-2"
                                                                onClick={() => setCropImage(photoPreview)}
                                                                disabled={saving}
                                                            >
                                                                ✂️ Adjust Photo
                                                            </button>

                                                            <button
                                                                type="button"
                                                                className="btn btn-success"
                                                                onClick={uploadProfilePhoto}
                                                                disabled={saving}
                                                            >
                                                                {saving
                                                                    ? "Uploading..."
                                                                    : "⬆ Upload Photo"
                                                                }
                                                            </button>

                                                        </div>

                                                    )}

                                                </div>

                                            </div>

                                            {/* PERSONAL INFORMATION */}

                                            <h4 className="text-primary mb-3">
                                                📋 Personal Information
                                            </h4>

                                            <hr />

                                            <div className="row">

                                                <div className="col-md-6 mb-4">
                                                    <label className="fw-bold">
                                                        Employee Code
                                                    </label>
                                                    <input
                                                        className="form-control form-control-lg bg-light"
                                                        value={employee.employeeCode || ""}
                                                        readOnly
                                                    />
                                                </div>

                                                <div className="col-md-6 mb-4">
                                                    <label className="fw-bold">
                                                        Email
                                                    </label>
                                                    <input
                                                        className="form-control form-control-lg bg-light"
                                                        value={employee.email || ""}
                                                        readOnly
                                                    />
                                                </div>

                                                <div className="col-md-6 mb-4">
                                                    <label className="fw-bold">
                                                        Phone Number
                                                    </label>
                                                    <input
                                                        className="form-control form-control-lg bg-light"
                                                        value={employee.phone || ""}
                                                        readOnly
                                                    />
                                                </div>

                                                <div className="col-md-6 mb-4">
                                                    <label className="fw-bold">
                                                        Gender
                                                    </label>
                                                    <input
                                                        className="form-control form-control-lg bg-light"
                                                        value={employee.gender || ""}
                                                        readOnly
                                                    />
                                                </div>

                                                <div className="col-md-6 mb-4">
                                                    <label className="fw-bold">
                                                        Date of Birth
                                                    </label>
                                                    <input
                                                        className="form-control form-control-lg bg-light"
                                                        value={employee.dob || ""}
                                                        readOnly
                                                    />
                                                </div>

                                                <div className="col-md-6 mb-4">
                                                    <label className="fw-bold">
                                                        Joining Date
                                                    </label>
                                                    <input
                                                        className="form-control form-control-lg bg-light"
                                                        value={employee.joiningDate || ""}
                                                        readOnly
                                                    />
                                                </div>

                                                <div className="col-md-6 mb-4">
                                                    <label className="fw-bold">
                                                        Department
                                                    </label>
                                                    <input
                                                        className="form-control form-control-lg bg-light"
                                                        value={employee.department?.departmentName || ""}
                                                        readOnly
                                                    />
                                                </div>

                                                <div className="col-md-6 mb-4">
                                                    <label className="fw-bold">
                                                        Designation
                                                    </label>
                                                    <input
                                                        className="form-control form-control-lg bg-light"
                                                        value={employee.designation?.designationName || ""}
                                                        readOnly
                                                    />
                                                </div>

                                                <div className="col-md-6 mb-4">
                                                    <label className="fw-bold">
                                                        Status
                                                    </label>
                                                    <input
                                                        className="form-control form-control-lg bg-light"
                                                        value={employee.status || ""}
                                                        readOnly
                                                    />
                                                </div>

                                                <div className="col-md-12 mb-4">
                                                    <label className="fw-bold">
                                                        Address
                                                    </label>
                                                    <textarea
                                                        className="form-control bg-light"
                                                        rows="4"
                                                        value={employee.address || ""}
                                                        readOnly
                                                    />
                                                </div>

                                            </div>

                                            <hr className="mt-4" />

                                            <div className="text-end">

                                                <button
                                                    className="btn btn-primary btn-lg px-4"
                                                    onClick={() => window.history.back()}
                                                >
                                                    ⬅ Back
                                                </button>

                                            </div>

                                        </>

                                    )}

                                </div>

                            </div>

                        </div>

                    </div>

                </div>
            </div>

            {/* IMAGE CROP MODAL */}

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

export default EmployeeProfile;