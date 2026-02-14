import axios from "axios";
import { getAccessToken } from "./auth";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add access token to requests if available
api.interceptors.request.use(
  (config) => {
    const token = getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle token expiration
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      // You can implement refresh token logic here
      localStorage.removeItem("accessToken");
      // Optionally redirect to login
      if (window.location.pathname !== "/LongIn") {
        window.location.href = "/LongIn";
      }
    }
    return Promise.reject(error);
  }
);

export default api;
