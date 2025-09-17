import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../style/autho2.css";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // First try admin login with the backend endpoint I provided
      try {
        const adminResponse = await fetch("http://localhost:8000/admin/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            username: formData.email, // Backend expects 'username' but we can use email
            password: formData.password
          }),
        });

        if (adminResponse.ok) {
          const adminData = await adminResponse.json();
          
          // Admin login successful - store admin tokens
          localStorage.setItem("adminToken", adminData.access_token);
          localStorage.setItem("adminEmail", formData.email);
          localStorage.setItem("role", "admin");
          
          alert("Admin login successful!");
          setTimeout(() => {
            navigate("/admin");
          }, 1500);
          return;
        }
      } catch (adminError) {
        console.log("Not an admin login or admin endpoint unavailable");
      }

      // If admin login failed, try regular customer login
      const response = await fetch("http://127.0.0.1:8000/api/v1/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const data = await response.json();

        // Store customer tokens
        localStorage.setItem("token", data.access_token || data.token);
        localStorage.setItem("role", data.role || "customer");

        alert("Login successful!");

        // redirect after short delay
        setTimeout(() => {
          navigate("/");
        }, 1500);

      } else {
        // Handle errors
        let errorMessage = "Invalid credentials!";
        try {
          const errorData = await response.json();
          if (errorData?.detail) {
            errorMessage = errorData.detail;
          }
        } catch (parseErr) {
          console.error("Non-JSON error response", parseErr);
        }
        setError(errorMessage);
      }

    } catch (err) {
      console.error("Network / server error:", err);
      setError("Something went wrong! Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2 className="auth-title">Login</h2>

        {error && (
          <p style={{ color: "red" }}>
            {typeof error === "object" ? error.msg || JSON.stringify(error) : error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="input-group">
            <i className="fas fa-user icon"></i>
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <i className="fas fa-lock icon"></i>
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" disabled={loading} className="auth-btn">
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Quick Links */}
        <div className="auth-links">
          <Link to="/forgot-password" className="auth-link">
            Forgot Password?
          </Link>
          <Link to="/signup" className="auth-link">
            Sign Up
          </Link>
        </div>

        {/* Divider */}
        <div className="divider">
          <hr className="flex-grow border-gray-300" />
          <span>or</span>
          <hr className="flex-grow border-gray-300" />
        </div>

        {/* Continue with Google */}
        <button
          onClick={() => alert("Google Login - Implement OAuth")}
          className="google-btn"
        >
          <i className="fab fa-google google-icon"></i>
          Continue with Google
        </button>
      </div>
    </div>
  );
};

export default Login;