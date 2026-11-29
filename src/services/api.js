import axios from "axios";

const API = axios.create({
    baseURL: "https://employee-backend-rwgr.onrender.com/api",
    headers: {
        "Content-Type": "application/json"
    }
});

// ==========================================
// REQUEST INTERCEPTOR
// ==========================================

API.interceptors.request.use(
    (config) => {

        // Do not send an old JWT token to login/register
        const publicEndpoints = [
            "/auth/login",
            "/auth/register"
        ];

        const isPublicEndpoint = publicEndpoints.some(
            endpoint => config.url?.replace(/\/$/, "").endsWith(endpoint)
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

            // Only clear session for unauthorized requests.
            // 403 can mean insufficient permissions, not an expired token.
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