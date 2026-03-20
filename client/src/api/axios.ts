import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000",
});


// attach token automatically
API.interceptors.request.use((config: any) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default API;