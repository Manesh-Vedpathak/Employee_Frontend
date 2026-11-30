import axios from "axios";

const API = axios.create({

    baseURL: "https://employee-backend-rwgr.onrender.com/api",

    timeout: 60000

});

// ==========================================
// REQUEST INTERCEPTOR
// ==========================================

API.interceptors.request.use(

    (config) => {

        const publicEndpoints = [
            "/auth/login",
            "/auth/register"
        ];

        const requestUrl = (config.url || "").replace(/\/$/, "");

        const isPublicEndpoint = publicEndpoints.some(
            endpoint => requestUrl.endsWith(endpoint)
        );

        if (!isPublicEndpoint) {

            const token = localStorage.getItem("token");

            if (token) {

                config.headers.Authorization = `Bearer ${token}`;

            }
        }

        return config;

    },

    (error) => Promise.reject(error)

);

// ==========================================
// RESPONSE INTERCEPTOR
// ==========================================

API.interceptors.response.use(

    (response) => response,

    (error) => {

        if (error.response) {

            const status = error.response.status;

            const requestUrl = error.config?.url || "";

            const isLoginOrRegister =
                requestUrl.includes("/auth/login") ||
                requestUrl.includes("/auth/register");

            // Clear session only for unauthorized requests.
            // Do not clear session for 403 permission errors.

            if (status === 401 && !isLoginOrRegister) {

                localStorage.removeItem("token");
                localStorage.removeItem("role");
                localStorage.removeItem("employeeId");
                localStorage.removeItem("username");

                window.location.href = "/";

            }
        }

        return Promise.reject(error);

    }

);

export default API;