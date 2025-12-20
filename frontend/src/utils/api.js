// frontend/src/utils/api.js
import axios from "axios";

// ✅ SINGLE SOURCE OF TRUTH
const API_URL = process.env.REACT_APP_API_URL;

if (!API_URL) {
  console.error(
    "❌ REACT_APP_API_URL is NOT defined. Set it in Render environment variables."
  );
}

console.log("🔗 API Base URL:", API_URL);
console.log("🌍 Environment:", process.env.NODE_ENV);

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 30000,
});

// Attach token if present
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Global error handler
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", {
      message: error.message,
      status: error.response?.status,
      url: error.config?.url,
      baseURL: error.config?.baseURL,
    });

    if (
      error.message === "Network Error" ||
      error.code === "ERR_NETWORK"
    ) {
      error.userMessage =
        "Cannot connect to backend. Check API URL and backend status.";
    }

    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  }
);
export const getApiUrl = () => API_URL;
export default api;