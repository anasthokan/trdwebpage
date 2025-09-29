// src/api.js
import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "http://localhost:5000/";

const client = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

// attach token automatically if present
client.interceptors.request.use((config) => {
  const token = localStorage.getItem("authToken");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const signup = async (payload) => {
  // payload: { name, email, password, ... }
  const res = await client.post("/api/auth/signup", payload);
  return res.data; // expect { token, user }
};

export const login = async (payload) => {
  // payload: { email, password }
  const res = await client.post("/api/auth/login", payload);
  return res.data; // expect { token, user }
};

export const forgotPassword = async (payload) => {
  // payload: { email }
  const res = await client.post("/api/auth/forgot-password", payload);
  return res.data;
};

export const resetPassword = async (token, payload) => {
  // token: password reset token from email or link. payload: { password }
  const res = await client.post(`/api/auth/reset-password/${token}`, payload);
  return res.data; // expect { token, user }
};

export const getMe = async () => {
  const res = await client.get("/api/auth/me");
  return res.data; // expect { user }
};

export default client;
