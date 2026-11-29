import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../../services/api";

function Register() {

    const navigate = useNavigate();

    const [user, setUser] = useState({
        username: "",
        email: "",
        password: "",
        role: "EMPLOYEE"
    });

    const handleChange = (e) => {

        setUser({
            ...user,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await API.post("/auth/register", user);

            alert("User Registered Successfully");

            navigate("/");

        } catch (error) {

            if (error.response) {

                alert(error.response.data);

            } else {

                alert("Server Error");

            }

        }

    };

    return (

        <div className="container-fluid vh-100 d-flex justify-content-center align-items-center bg-light">

            <div
                className="card shadow p-4"
                style={{ width: "450px" }}>

                <h2 className="text-center mb-4">

                    Employee Registration

                </h2>

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">

                        <label className="form-label">
                            Username
                        </label>

                        <input
                            type="text"
                            className="form-control"
                            name="username"
                            value={user.username}
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <div className="mb-3">

                        <label className="form-label">
                            Email
                        </label>

                        <input
                            type="email"
                            className="form-control"
                            name="email"
                            value={user.email}
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <div className="mb-3">

                        <label className="form-label">
                            Password
                        </label>

                        <input
                            type="password"
                            className="form-control"
                            name="password"
                            value={user.password}
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <div className="mb-3">

                        <label className="form-label">
                            Role
                        </label>

                        <select
                            className="form-control"
                            name="role"
                            value={user.role}
                            onChange={handleChange}>

                            <option value="EMPLOYEE">
                                Employee
                            </option>

                            <option value="ADMIN">
                                Admin
                            </option>

                        </select>

                    </div>

                    <button
                        className="btn btn-success w-100">

                        Register

                    </button>

                </form>

                <div className="text-center mt-3">

                    Already have an account?

                    <Link to="/" className="ms-2">

                        Login

                    </Link>

                </div>

            </div>

        </div>

    );

}

export default Register;