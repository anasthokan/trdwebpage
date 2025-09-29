import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ phone: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    // ✅ Check backend API (mock success)
    const fakeAuthToken = "sample_token_" + Date.now();

    // Save in localStorage
    localStorage.setItem("authToken", fakeAuthToken);
    localStorage.setItem("phone", form.phone);

    // ✅ Redirect to Home
    navigate("/home");
  };

  return (
    <div className="login-page">
      <div className="top-bar">
        <img
          src="https://latestlogo.com/wp-content/uploads/2024/02/vivo.png"
          alt="Vivo Logo"
          className="logo"
        />
      </div>

      <div className="login-card">
        <div className="card-header">
          <h2>Welcome Back</h2>
          <button className="register-link" onClick={() => navigate("/register")}>
            Create Account
          </button>
        </div>

        <form className="login-form" onSubmit={handleLogin}>
          <label>Mobile Number</label>
          <div className="input-row">
            <span className="prefix">+91</span>
            <input
              type="text"
              name="phone"
              placeholder="Please enter your number"
              value={form.phone}
              onChange={handleChange}
            />
          </div>

          <label>Password</label>
          <div className="input-row">
            <input
              type="password"
              name="password"
              placeholder="Please enter password"
              value={form.password}
              onChange={handleChange}
            />
          </div>

          <div className="forgot-password">
  <a onClick={() => navigate("/forgot-password")}>Forgot Password?</a>
</div>


          <button type="submit" className="login-btn">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
