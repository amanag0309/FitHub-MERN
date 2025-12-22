import axios from 'axios';

// ✅ HARD-CODE production backend
const API_URL =
  process.env.NODE_ENV === 'production'
    ? 'https://fithub-4rj7.onrender.com/api'
    : 'http://localhost:5000/api';

console.log('🔗 API URL:', API_URL);

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

// Attach token if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Exports REQUIRED by project
export const getApiUrl = () => API_URL;

export const checkBackendHealth = async () => {
  try {
    const base = API_URL.replace('/api', '');
    const res = await axios.get(`${base}/health`);
    return { success: true, data: res.data };
  } catch (err) {
    return { success: false, error: err.message };
  }
};

export default api;
