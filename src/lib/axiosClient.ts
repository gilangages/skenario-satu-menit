import axios from "axios";

export const axiosClient = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Opsional: Kalau nanti butuh Interceptors untuk handle error global, taruh di sini
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Bisa dipasang alert global di sini nanti
    return Promise.reject(error);
  },
);
