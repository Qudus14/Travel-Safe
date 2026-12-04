import axios from "axios";

// ─── Base Client ────────────────────────────────────────────────
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// ─── Request Interceptor: Attach Auth Token ─────────────────────
api.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("auth_token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }

    // Let the browser set Content-Type (with boundary) for FormData bodies
    if (config.data instanceof FormData) {
      delete config.headers["Content-Type"];
    }

    return config;
  },
  (error) => Promise.reject(error),
);

// ─── Response Interceptor: Normalize Errors ─────────────────────
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Build a consistent error shape regardless of server response format
    const apiError: { message: string; status: number; errors?: any } = {
      message: "An unexpected error occurred",
      status: error.response?.status || 500,
    };

    if (error.response?.data) {
      const data = error.response.data;
      apiError.message =
        data.message || data.error || data.detail || apiError.message;
      if (data.errors) {
        apiError.errors = data.errors;
      }
    } else if (error.message) {
      apiError.message = error.message;
    }

    // Auto-logout on 401 — token expired or invalid
    if (apiError.status === 401 && typeof window !== "undefined") {
      localStorage.removeItem("auth_token");
      localStorage.removeItem("auth_user");
      // Only redirect if we're not already on an auth page
      if (
        !window.location.pathname.startsWith("/login") &&
        !window.location.pathname.startsWith("/register")
      ) {
        window.location.href = "/login";
      }
    }

    return Promise.reject(apiError);
  },
);

export default api;
