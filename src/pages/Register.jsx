import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Register.css";

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    phone: "",
    password: "",
    inviteCode: "",
    verification: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = (e) => {
    e.preventDefault();

    // ✅ Call backend API here (mock example)
    const fakeAuthToken = "sample_token_" + Date.now();

    // Save to localStorage
    localStorage.setItem("authToken", fakeAuthToken);
    localStorage.setItem("phone", form.phone);

    // ✅ Redirect to Home
    navigate("/home");
  };

  return (
    <div className="register-container">
      <div className="top-bar">
        <img
          src="https://latestlogo.com/wp-content/uploads/2024/02/vivo.png"
          alt="Vivo Logo"
          className="logo"
        />
      </div>

      <div className="card">
        <h2 className="register-title">Register</h2>

        <form onSubmit={handleRegister}>
          <div className="input-group">
            <input
              type="text"
              name="phone"
              placeholder="Please enter your number"
              value={form.phone}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <input
              type="password"
              name="password"
              placeholder="Please enter your password"
              value={form.password}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <input
              type="text"
              name="inviteCode"
              placeholder="Enter Invitation code"
              value={form.inviteCode}
              onChange={handleChange}
            />
          </div>

          <div className="verification-row">
            <input
              type="text"
              name="verification"
              placeholder="Enter verification code"
              value={form.verification}
              onChange={handleChange}
            />
            <button type="button" className="send-btn">
              Send
            </button>
          </div>

          <button type="submit" className="register-btn">
            Register
          </button>
        </form>

        <p className="login-text">
          Already have an account?{" "}
          <span className="login-link" onClick={() => navigate("/login")}>
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default Register;
