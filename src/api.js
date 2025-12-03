import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
});

// Automatically add X-USER-ID header if stored
api.interceptors.request.use((config) => {
  const userId = localStorage.getItem("userId");
  if (userId) {
    config.headers["X-USER-ID"] = userId;
  }
  return config;
});

export default api;
