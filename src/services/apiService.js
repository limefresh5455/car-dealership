import axios from "axios";
import { API_BASE_URL } from "../config/apiConfig";
import { authService } from "./authService";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
    'ngrok-skip-browser-warning': 'true',
  },
  timeout: 15000,
});

apiClient.interceptors.request.use((config) => {
  const token = authService.getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor to handle 401 errors (logout on token expiry)
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    // If 401 error, token is expired - logout user
    if (error.response?.status === 401) {
      authService.logout();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

class ApiService {

  async post(endpoint, body) {
    try {
      const response = await apiClient.post(endpoint, body);
      return response.data;
    } catch (error) {
      if (error.response) {
        const message =
          error.response.data?.detail ||
          error.response.data?.message ||
          "Server error";
        throw new Error(message);
      }

      if (error.request) {
        throw new Error(
          "Network error. Please check your internet connection."
        );
      }

      throw new Error("Unexpected error occurred");
    }
  }

  async get(endpoint) {
    try {
      const response = await apiClient.get(endpoint);
      return response.data;
    } catch (error) {
      if (error.response) {
        const message =
          error.response.data?.detail ||
          error.response.data?.message ||
          "Server error";
        throw new Error(message);
      }

      if (error.request) {
        throw new Error(
          "Network error. Please check your internet connection."
        );
      }

      throw new Error("Unexpected error occurred");
    }
  }

  async delete(endpoint) {
    try {
      const response = await apiClient.delete(endpoint);
      return response.data;
    } catch (error) {
      if (error.response) {
        const message =
          error.response.data?.detail ||
          error.response.data?.message ||
          "Server error";
        throw new Error(message);
      }
      if (error.request) {
        throw new Error("Network error. Please check your connection.");
      }
      throw new Error("Unexpected error occurred");
    }
  }

  async put(endpoint, body) {
    try {
      const response = await apiClient.put(endpoint, body);
      return response.data;
    } catch (error) {
      if (error.response) {
        const message =
          error.response.data?.detail ||
          error.response.data?.message ||
          "Server error";
        throw new Error(message);
      }
      if (error.request) {
        throw new Error("Network error. Please check your connection.");
      }
      throw new Error("Unexpected error occurred");
    }
  }

}

export const apiService = new ApiService();