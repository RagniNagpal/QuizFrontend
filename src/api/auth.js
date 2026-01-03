// src/api/auth.js
import axios from "axios";

const API = axios.create({
  baseURL: "https://quiz-backend-rho-blush.vercel.app",
  withCredentials: true,
});

export const signupUser = async (data) => {
  return await API.post("/signup", data);
};

export const loginUser = async (data) => {
  return await API.post("/login", data);
};

