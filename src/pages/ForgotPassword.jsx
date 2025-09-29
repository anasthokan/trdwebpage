import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ForgotPassword.css";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ phone: "", newPassword: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Mock backend call for password update
    // In real project: axios.post("/api/auth/forgot-password", form)
    console.log("Updating password for:", form.phone);

    // ✅ Generate new token after password reset
    const newToken = "reset_token_" + Date.now();
    localStorage.setItem("authToken", newToken);
    localStorage.setItem("phone", form.phone);

    alert("Password updated successfully!");

    // ✅ Redirect to Login
    navigate("/login");
  };

  return (
    <div className="forgot-container">
      <div className="top-bar">
        <img
          src="https://latestlogo.com/wp-content/uploads/2024/02/vivo.png"
          alt="Vivo Logo"
          className="logo"
        />
      </div>

      <div className="forgot-card">
        <h2 className="forgot-title">Reset Password</h2>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <input
              type="text"
              name="phone"
              placeholder="Enter registered mobile number"
              value={form.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <input
              type="password"
              name="newPassword"
              placeholder="Enter new password"
              value={form.newPassword}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="reset-btn">
            Update Password
          </button>
        </form>

        <p className="back-login">
          Back to{" "}
          <span className="login-link" onClick={() => navigate("/login")}>
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;
