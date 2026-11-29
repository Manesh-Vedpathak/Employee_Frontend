import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:8080/api",
    headers: {
        "Content-Type": "application/json"
    }
});

// Add JWT token only to protected requests
API.interceptors.request.use(
    (config) => {

        // Do NOT send old JWT token to login/register
        if (
            config.url !== "/auth/login" &&
            config.url !== "/auth/register"
        ) {

            const token = localStorage.getItem("token");

            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
        }

        return config;
    },

    (error) => {
        return Promise.reject(error);
    }
);


// Handle authentication errors
API.interceptors.response.use(
    (response) => response,

    (error) => {

        if (error.response) {

            const status = error.response.status;

            // Token expired/invalid
            if (status === 401 || status === 403) {

                // Don't redirect when login itself fails
                if (
                    error.config &&
                    error.config.url !== "/auth/login"
                ) {

                    localStorage.removeItem("token");
                    localStorage.removeItem("role");
                    localStorage.removeItem("employeeId");
                    localStorage.removeItem("username");

                    window.location.href = "/";
                }
            }
        }

        return Promise.reject(error);
    }
);

export default API;