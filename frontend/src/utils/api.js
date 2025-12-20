// frontend/src/utils/api.js
import axios from 'axios';

/* -----------------------------
   API URL detection
-------------------------------- */
const detectApiUrl = () => {
  // Highest priority: env variable
  if (process.env.REACT_APP_API_URL) {
    return process.env.REACT_APP_API_URL;
  }

  // Production fallback
  if (process.env.NODE_ENV === 'production') {
    return 'https://fithub-4rj7.onrender.com/api';
  }

  // Development fallback
  return 'http://localhost:5000/api';
};

const API_URL = detectApiUrl();

/* -----------------------------
   Axios instance
-------------------------------- */
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
  withCredentials: false,
});

/* -----------------------------
   Request interceptor
-------------------------------- */
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/* -----------------------------
   Response interceptor
-------------------------------- */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error?.message);
    return Promise.reject(error);
  }
);

/* -----------------------------
   REQUIRED named exports
   (prevents build errors)
-------------------------------- */

// ✔ used by other components
export const getApiUrl = () => API_URL;

// ✔ used by other components
export const checkBackendHealth = async () => {
  try {
    const base = API_URL.replace('/api', '');
    const res = await axios.get(`${base}/health`, { timeout: 15000 });
    return { success: true, data: res.data };
  } catch (err) {
    return { success: false, error: err.message };
  }
};

/* -----------------------------
   Default export
-------------------------------- */
export default api;
