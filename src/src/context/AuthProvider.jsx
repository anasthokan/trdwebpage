// src/context/AuthProvider.jsx
import React, { createContext, useEffect, useState } from "react";
import { login as apiLogin, signup as apiSignup, getMe } from "../api";
import { useNavigate } from "react-router-dom";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // helper: save token + location locally
  const saveAuthLocally = (token, userObj, location) => {
    localStorage.setItem("authToken", token);
    localStorage.setItem("authUser", JSON.stringify(userObj));
    if (location) localStorage.setItem("userLocation", JSON.stringify(location));
  };

  // get browser location (promise)
  const getBrowserLocation = () =>
    new Promise((resolve) => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            resolve({
              lat: pos.coords.latitude,
              lng: pos.coords.longitude,
            });
          },
          () => resolve(null),
          { timeout: 5000 }
        );
      } else {
        resolve(null);
      }
    });

  // auto-login: check token and validate with server
  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem("authToken");
      if (token) {
        try {
          const res = await getMe(); // will send token via interceptor
          setUser(res.user);
        } catch (err) {
          console.warn("Auto-login failed:", err);
          localStorage.removeItem("authToken");
          localStorage.removeItem("authUser");
        }
      }
      setLoading(false);
    };
    initAuth();
  }, []);

  const signup = async (formData) => {
    setLoading(true);
    try {
      const location = await getBrowserLocation();
      const payload = { ...formData, location };
      const res = await apiSignup(payload);
      saveAuthLocally(res.token, res.user, location);
      setUser(res.user);
      navigate("/"); // redirect home after signup
    } finally {
      setLoading(false);
    }
  };

  const login = async (formData) => {
    setLoading(true);
    try {
      const location = await getBrowserLocation();
      const payload = { ...formData, location };
      const res = await apiLogin(payload);
      saveAuthLocally(res.token, res.user, location);
      setUser(res.user);
      navigate("/"); // redirect home after login
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("authUser");
    localStorage.removeItem("userLocation");
    setUser(null);
    navigate("/login");
  };

  return (
    <AuthContext.Provider value={{ user, loading, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
