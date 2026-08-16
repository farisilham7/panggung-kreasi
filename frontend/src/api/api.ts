import axios from "axios";

console.log("VITE_API_URL =", import.meta.env.VITE_API_URL);

const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ??
    "http://127.0.0.1:8000/api",

  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

console.log("Axios BaseURL =", api.defaults.baseURL);

export const AUTH_TOKEN_KEY = "panggung-kreasi:token";

/* ==========================================
 * Request Interceptor — sisipkan Bearer token
 * ========================================== */

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(AUTH_TOKEN_KEY);

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

/* ==========================================
 * Response Interceptor — token invalid/expired
 * ========================================== */

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isUnauthorized = error?.response?.status === 401;
    const isLoginRequest = error?.config?.url?.includes("/login");

    if (isUnauthorized && !isLoginRequest) {
      localStorage.removeItem(AUTH_TOKEN_KEY);

      if (window.location.pathname !== "/") {
        window.location.href = "/";
      }
    }

    return Promise.reject(error);
  }
);

export default api;
