import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("authToken");

  if (!token) {
    // 🚫 No token → send to Login
    return <Navigate to="/login" replace />;
  }

  // ✅ Token exists → allow page
  return children;
};

export default ProtectedRoute;
