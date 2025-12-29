import axios from "axios";
import { data } from "react-router-dom";

const API = axios.create({
  baseURL: "https://orgliv-backend.onrender.com/api",
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

API.post("/auth/login" , data)

export default API;
