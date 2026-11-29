import { useNavigate } from "react-router-dom";
import {
   
    FaSignOutAlt
} from "react-icons/fa";

function Navbar() {

    const navigate = useNavigate();

  
    const role = localStorage.getItem("role");

    const logout = () => {
        localStorage.clear();
        navigate("/");
    };

    const today = new Date().toLocaleDateString();
    const time = new Date().toLocaleTimeString();

    return (

        <nav
            className="navbar navbar-expand-lg shadow"
            style={{
                background: "linear-gradient(90deg,#0d6efd,#6610f2)"
            }}
        >

            <div className="container-fluid">

                <h4 className="text-white fw-bold m-0">
                    Employee Management System
                </h4>

                <div className="d-flex align-items-center">

                    <div className="text-white me-4 text-end">

                        <div>
                            
                            {today}
                        </div>

                        <small>{time}</small>

                    </div>

                   

                    <div className="text-white me-4">

                       

                        <small>{role}</small>

                    </div>

                    <button
                        className="btn btn-danger"
                        style={{
                            borderRadius: "10px"
                        }}
                        onClick={logout}
                    >
                        <FaSignOutAlt className="me-2"/>
                        Logout
                    </button>

                </div>

            </div>

        </nav>

    );

}

export default Navbar;