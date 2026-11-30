import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../../services/api";

import Navbar from "../../components/Navbar";
import AdminSidebar from "../../components/AdminSidebar";
import ImageCropModal from "../../components/ImageCropModal";

function AddEmployee() {

    const navigate = useNavigate();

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

    const [departments, setDepartments] = useState([]);
    const [designations, setDesignations] = useState([]);

    const [photo, setPhoto] = useState(null);
    const [photoPreview, setPhotoPreview] = useState(null);
    const [cropImage, setCropImage] = useState(null);

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadDepartments();
        loadDesignations();
    }, []);

    const loadDepartments = async () => {
        try {
            const res = await API.get("/admin/departments");
            setDepartments(res.data);
        } catch (error) {
            console.error("Department loading error:", error);
        }
    };

    const loadDesignations = async () => {
        try {
            const res = await API.get("/admin/designations");
            setDesignations(res.data);
        } catch (error) {
            console.error("Designation loading error:", error);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setEmployee(prev => ({
            ...prev,
            [name]: value
        }));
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

    const uploadEmployeePhoto = async (employeeId) => {

        if (!photo) return null;

        const formData = new FormData();

        formData.append("file", photo);

        const response = await API.post(
            `/admin/employees/${employeeId}/upload-photo`,
            formData
        );

        return response.data;
    };

    // ==========================================
    // SAVE EMPLOYEE
    // ==========================================

    const saveEmployee = async (e) => {

        e.preventDefault();

        if (loading) return;

        try {

            setLoading(true);

            // First create employee
            const response = await API.post(
                "/admin/employees",
                employee
            );

            const employeeId = response.data.id;

            if (!employeeId) {
                throw new Error("Employee ID was not returned by the server.");
            }

            // Then upload selected photo
            if (photo) {

                await uploadEmployeePhoto(employeeId);

            }

            alert(
                photo
                    ? "Employee and photo added successfully!"
                    : "Employee added successfully!"
            );

            navigate("/admin/employees");

        } catch (error) {

            console.error("Add employee error:", error);

            const message =
                error.response?.data?.message ||
                error.response?.data ||
                error.message ||
                "Failed to add employee.";

            alert(
                typeof message === "string"
                    ? message
                    : "Failed to add employee. Please check server logs."
            );

        } finally {

            setLoading(false);

        }
    };

    // ==========================================
    // UI
    // ==========================================

    return (
        <>
            <Navbar />

            <div className="d-flex">

                <AdminSidebar />

                <div className="container-fluid p-4">

                    <div className="row justify-content-center">

                        <div className="col-lg-10">

                            <div className="card shadow-lg border-0">

                                <div
                                    className="card-header text-white"
                                    style={{
                                        background: "linear-gradient(90deg,#0d6efd,#6610f2)"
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

                                    <form onSubmit={saveEmployee}>

                                        <div className="row">

                                            <div className="col-12">
                                                <h4 className="text-primary mb-3">
                                                    👤 Personal Information
                                                </h4>
                                                <hr />
                                            </div>

                                            <div className="col-md-6 mb-3">
                                                <label className="form-label fw-bold">
                                                    Employee Code
                                                </label>
                                                <input
                                                    className="form-control form-control-lg"
                                                    name="employeeCode"
                                                    value={employee.employeeCode}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </div>

                                            <div className="col-md-6 mb-3">
                                                <label className="form-label fw-bold">
                                                    First Name
                                                </label>
                                                <input
                                                    className="form-control form-control-lg"
                                                    name="firstName"
                                                    value={employee.firstName}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </div>

                                            <div className="col-md-6 mb-3">
                                                <label className="form-label fw-bold">
                                                    Last Name
                                                </label>
                                                <input
                                                    className="form-control form-control-lg"
                                                    name="lastName"
                                                    value={employee.lastName}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </div>

                                            <div className="col-md-6 mb-3">
                                                <label className="form-label fw-bold">
                                                    Email Address
                                                </label>
                                                <input
                                                    type="email"
                                                    className="form-control form-control-lg"
                                                    name="email"
                                                    value={employee.email}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </div>

                                            <div className="col-md-6 mb-3">
                                                <label className="form-label fw-bold">
                                                    Phone Number
                                                </label>
                                                <input
                                                    className="form-control form-control-lg"
                                                    name="phone"
                                                    value={employee.phone}
                                                    onChange={handleChange}
                                                />
                                            </div>

                                            <div className="col-md-6 mb-3">
                                                <label className="form-label fw-bold">
                                                    Gender
                                                </label>
                                                <select
                                                    className="form-select form-select-lg"
                                                    name="gender"
                                                    value={employee.gender}
                                                    onChange={handleChange}
                                                >
                                                    <option value="">Select Gender</option>
                                                    <option value="Male">Male</option>
                                                    <option value="Female">Female</option>
                                                </select>
                                            </div>

                                            <div className="col-md-6 mb-3">
                                                <label className="form-label fw-bold">
                                                    Date of Birth
                                                </label>
                                                <input
                                                    type="date"
                                                    className="form-control form-control-lg"
                                                    name="dob"
                                                    value={employee.dob}
                                                    onChange={handleChange}
                                                />
                                            </div>

                                            <div className="col-md-6 mb-3">
                                                <label className="form-label fw-bold">
                                                    Joining Date
                                                </label>
                                                <input
                                                    type="date"
                                                    className="form-control form-control-lg"
                                                    name="joiningDate"
                                                    value={employee.joiningDate}
                                                    onChange={handleChange}
                                                />
                                            </div>

                                            <div className="col-12 mb-4">
                                                <label className="form-label fw-bold">
                                                    Address
                                                </label>
                                                <textarea
                                                    className="form-control"
                                                    rows="3"
                                                    name="address"
                                                    value={employee.address}
                                                    onChange={handleChange}
                                                />
                                            </div>

                                            <div className="col-12 mt-3">
                                                <h4 className="text-primary mb-3">
                                                    🏢 Job Information
                                                </h4>
                                                <hr />
                                            </div>

                                            <div className="col-md-6 mb-3">
                                                <label className="form-label fw-bold">
                                                    Department
                                                </label>
                                                <select
                                                    className="form-select form-select-lg"
                                                    name="departmentId"
                                                    value={employee.departmentId}
                                                    onChange={handleChange}
                                                    required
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
                                                <label className="form-label fw-bold">
                                                    Designation
                                                </label>
                                                <select
                                                    className="form-select form-select-lg"
                                                    name="designationId"
                                                    value={employee.designationId}
                                                    onChange={handleChange}
                                                    required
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
                                                <label className="form-label fw-bold">
                                                    Status
                                                </label>
                                                <select
                                                    className="form-select form-select-lg"
                                                    name="status"
                                                    value={employee.status}
                                                    onChange={handleChange}
                                                >
                                                    <option value="ACTIVE">ACTIVE</option>
                                                    <option value="INACTIVE">INACTIVE</option>
                                                </select>
                                            </div>

                                            {/* EMPLOYEE PHOTO */}

                                            <div className="col-md-6 mb-3">

                                                <label className="form-label fw-bold">
                                                    Employee Photo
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

                                                {photoPreview && (
                                                    <div className="mt-3">

                                                        <img
                                                            src={photoPreview}
                                                            alt="Employee Preview"
                                                            width="130"
                                                            height="130"
                                                            className="rounded-circle border border-3 border-primary shadow"
                                                            style={{ objectFit: "cover" }}
                                                        />

                                                        <div className="mt-2">
                                                            <button
                                                                type="button"
                                                                className="btn btn-outline-primary btn-sm"
                                                                onClick={() => setCropImage(photoPreview)}
                                                            >
                                                                ✂️ Adjust Photo
                                                            </button>
                                                        </div>

                                                    </div>
                                                )}

                                            </div>

                                            <div className="col-12 mt-3">
                                                <h4 className="text-primary mb-3">
                                                    🔐 Login Credentials
                                                </h4>
                                                <hr />
                                            </div>

                                            <div className="col-md-6 mb-3">
                                                <label className="form-label fw-bold">
                                                    Username
                                                </label>
                                                <input
                                                    className="form-control form-control-lg"
                                                    name="username"
                                                    value={employee.username}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </div>

                                            <div className="col-md-6 mb-3">
                                                <label className="form-label fw-bold">
                                                    Password
                                                </label>
                                                <input
                                                    type="password"
                                                    className="form-control form-control-lg"
                                                    name="password"
                                                    value={employee.password}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </div>

                                        </div>

                                        <hr className="mt-4" />

                                        <div className="d-flex justify-content-end">

                                            <button
                                                type="button"
                                                className="btn btn-outline-secondary btn-lg me-3 px-4"
                                                disabled={loading}
                                                onClick={() => navigate("/admin/employees")}
                                            >
                                                Cancel
                                            </button>

                                            <button
                                                type="submit"
                                                className="btn btn-success btn-lg px-4"
                                                disabled={loading}
                                            >
                                                {loading ? "Saving..." : "💾 Save Employee"}
                                            </button>

                                        </div>

                                    </form>

                                </div>
                            </div>
                        </div>
                    </div>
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

export default AddEmployee;