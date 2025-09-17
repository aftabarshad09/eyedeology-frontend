import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../style/autho.css";

const API_BASE = "http://127.0.0.1:8000/api/v1";

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

 const handleSubmit = async (e) => {
  e.preventDefault();
  setError(""); 
  setLoading(true);

  try {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (!res.ok) {
      const body = await res.json().catch(() => null);

      // Handle FastAPI validation errors
      if (body?.detail && Array.isArray(body.detail)) {
        setError(body.detail.map(err => err.msg).join(", ")); // show all error messages
      } else {
        setError(body?.detail || body?.message || "Register failed");
      }
      return;
    }

    alert("Account created — please login");
    navigate("/login");
  } catch (err) {
    console.error("Signup error:", err);
    setError("Network error. Check server.");
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="auth-containers">
      <div>
        <form className="auth-forms" onSubmit={handleSubmit}>
          <h2>Create Account</h2>

            {error && (
          <p style={{ color: "red" }}>
            {typeof error === "object" ? error.msg || JSON.stringify(error) : error}
          </p>
        )}

          <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required />
          <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required />
          <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} required />

          <button type="submit" disabled={loading}>{loading ? "Registering..." : "Sign Up"}</button>
        </form>
      </div>

      <div className="auth-linkss">
        <Link to="/login" className="auth-links">Already have an account? Login</Link>
        <Link to="/forgot-password" className="auth-links">Forgot Password?</Link>
      </div>
    </div>
  );
};

export default Signup;
