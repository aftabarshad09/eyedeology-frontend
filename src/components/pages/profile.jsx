// src/components/pages/Account.jsx
import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../style/profile.css";

const BASE_URL = "http://127.0.0.1:8000/api/v1";

const provincesPK = [
  "Punjab",
  "Sindh",
  "Khyber Pakhtunkhwa",
  "Balochistan",
  "Islamabad Capital Territory",
  "Gilgit-Baltistan",
  "Azad Jammu & Kashmir",
];

const Account = () => {
  const navigate = useNavigate();
  // keep your token const but don't rely on it inside fetchUserData (use fresh from localStorage)
  const token = localStorage.getItem("token");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Profile form state
  const [profileForm, setProfileForm] = useState({
    name: "",
    phone: "",
    address_line1: "",
    address_line2: "",
    city: "",
    province: "",
    postal_code: "",
  });

  // Password change state
  const [passwords, setPasswords] = useState({
    old_password: "",
    new_password: "",
    confirm_password: ""
  });
  const [passwordErrors, setPasswordErrors] = useState({});

  // Photo upload state
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [photoPreview, setPhotoPreview] = useState("");

  // Load profile + orders
  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }
    fetchUserData();
  }, [token, navigate]);

  const fetchUserData = async () => {
    // ALWAYS read latest token from localStorage (avoid stale token captured by closure)
    const currentToken = localStorage.getItem("token");
    if (!currentToken) {
      logout();
      return;
    }

    try {
      const res = await fetch(`${BASE_URL}/users/me`, {
        headers: {
          Authorization: `Bearer ${currentToken}`,
          "Content-Type": "application/json",
        },
      });

      if (res.status === 401) {
        // token invalid or expired
        logout();
        return;
      }

      if (!res.ok) {
        // try to get error detail for debugging
        const errBody = await res.json().catch(() => null);
        console.error("Failed to fetch user data:", errBody);
        throw new Error("Failed to fetch user data");
      }

      const userRes = await res.json();
      setUser(userRes);
      setOrders([]); // leave orders empty for now

      setProfileForm({
        name: userRes?.name || "",
        phone: userRes?.phone || "",
        address_line1: userRes?.address_line1 || "",
        address_line2: userRes?.address_line2 || "",
        city: userRes?.city || "",
        province: userRes?.province || "",
        postal_code: userRes?.postal_code || "",
      });

      if (userRes?.photo_url) {
        setPhotoPreview(`${BASE_URL.replace("/api/v1", "")}${userRes.photo_url}`);
      }
    } catch (error) {
      console.error("Fetch error:", error);
      showMessage("error", "Failed to load profile data");
    } finally {
      setLoading(false);
    }
  };


  // Show message helper
  const showMessage = (type, text, duration = 3000) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: '', text: '' }), duration);
  };

  // Profile change handler
  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileForm(prev => ({ ...prev, [name]: value }));
  };

  // Update profile
  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const currentToken = localStorage.getItem("token");
      if (!currentToken) return logout();

      const res = await fetch(`${BASE_URL}/users/me`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${currentToken}`,
        },
        body: JSON.stringify(profileForm),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => null);
        throw new Error(errorData?.detail || "Update failed");
      }

      const data = await res.json();
      setUser(data);
      showMessage('success', 'Profile updated successfully!');

    } catch (err) {
      showMessage('error', err.message);
    } finally {
      setSaving(false);
    }
  };

  // Handle file selection for photo
  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type and size
    if (!file.type.startsWith('image/')) {
      showMessage('error', 'Please select an image file');
      return;
    }

    if (file.size > 5 * 1024 * 1024) { // 5MB limit
      showMessage('error', 'Image must be less than 5MB');
      return;
    }

    setSelectedFile(file);

    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => setPhotoPreview(e.target.result);
    reader.readAsDataURL(file);
  };

  // Upload photo
  const handlePhotoUpload = async () => {
    if (!selectedFile) {
      showMessage('error', 'Please select an image first');
      return;
    }

    setUploadingPhoto(true);

    try {
      const currentToken = localStorage.getItem("token");
      if (!currentToken) return logout();

      const formData = new FormData();
      formData.append("file", selectedFile);

      const res = await fetch(`${BASE_URL}/users/upload-photo`, {
        method: "POST",
        // DO NOT set Content-Type for FormData; browser will set it including boundary
        headers: { Authorization: `Bearer ${currentToken}` },
        body: formData,
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => null);
        throw new Error(errorData?.detail || "Upload failed");
      }

      const data = await res.json();
      setUser(data);
      setSelectedFile(null);
      showMessage('success', 'Profile photo updated successfully!');

    } catch (err) {
      showMessage('error', err.message);
    } finally {
      setUploadingPhoto(false);
    }
  };

  // Validate password form
  const validatePasswordForm = () => {
    const errors = {};

    if (passwords.new_password.length < 6) {
      errors.new_password = "Password must be at least 6 characters";
    }

    if (passwords.new_password !== passwords.confirm_password) {
      errors.confirm_password = "Passwords do not match";
    }

    setPasswordErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Change password
  const handlePasswordReset = async (e) => {
    e.preventDefault();

    if (!validatePasswordForm()) {
      return;
    }

    try {
      const currentToken = localStorage.getItem("token");
      if (!currentToken) return logout();

      const res = await fetch(`${BASE_URL}/auth/reset-password`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${currentToken}`,
        },
        body: JSON.stringify({
          old_password: passwords.old_password,
          new_password: passwords.new_password
        }),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => null);
        throw new Error(errorData?.detail || "Password update failed");
      }

      showMessage('success', 'Password updated successfully!');
      setPasswords({ old_password: "", new_password: "", confirm_password: "" });
      setPasswordErrors({});

    } catch (err) {
      showMessage('error', err.message);
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
    showMessage('success', 'Logged out successfully');
  };

  if (loading) {
    return (
      <div className="account-loading">
        <div className="loading-spinner"></div>
        <p>Loading your profile...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="account-error">
        <p>Failed to load profile. Please try again.</p>
        <button onClick={fetchUserData} className="btn primary">
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="account-container">
      {/* Message Toast */}
      {message.text && (
        <div className={`message-toast ${message.type}`}>
          {message.text}
        </div>
      )}

      <div className="account-header">
        <h2>My Profile</h2>
        <div className="account-actions">
          {user.role === "seller" && (
            <Link to="/seller-dashboard" className="btn ghost">
              <i className="fas fa-store"></i> Seller Dashboard
            </Link>
          )}
          <button className="btn danger" onClick={logout}>
            <i className="fas fa-sign-out-alt"></i> Logout
          </button>
        </div>
      </div>

      <div className="account-grid">
        {/* Left: Profile Card */}
        <section className="card profile-card">
          <div className="avatar-wrap">
            <img
              src={photoPreview || user.photo_url
                ? `${BASE_URL.replace('/api/v1', '')}${user.photo_url}`
                : "https://via.placeholder.com/160?text=Upload+Photo"
              }
              alt="Profile"
              className="avatar"
              onError={(e) => {
                e.target.src = "https://via.placeholder.com/160?text=Upload+Photo";
              }}
            />
            <div className="upload-controls">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                id="photo-upload"
                style={{ display: 'none' }}
              />
              <label htmlFor="photo-upload" className="btn">
                <i className="fas fa-camera"></i> Choose Image
              </label>
              {selectedFile && (
                <button
                  className="btn primary"
                  onClick={handlePhotoUpload}
                  disabled={uploadingPhoto}
                >
                  {uploadingPhoto ? 'Uploading...' : 'Upload Photo'}
                </button>
              )}
            </div>
            {selectedFile && (
              <p className="file-info">
                Selected: {selectedFile.name} ({Math.round(selectedFile.size / 1024)}KB)
              </p>
            )}
          </div>

          <div className="profile-info">
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Role:</strong> <span className="role-badge">{user.role}</span></p>
            {user.phone && <p><strong>Phone:</strong> {user.phone}</p>}
            {user.address_line1 && (
              <p><strong>Address:</strong> {user.address_line1}{user.address_line2 && `, ${user.address_line2}`}</p>
            )}
            {(user.city || user.province) && (
              <p><strong>Location:</strong> {[user.city, user.province].filter(Boolean).join(', ')}</p>
            )}
          </div>
        </section>

        {/* Right: Edit Profile & Address */}
        <section className="card edit-card">
          <h3>Edit Profile & Address</h3>
          <form onSubmit={handleUpdateProfile} className="form-grid">
            <div className="field">
              <label>Full Name *</label>
              <input
                name="name"
                value={profileForm.name}
                onChange={handleProfileChange}
                required
                placeholder="Enter your full name"
              />
            </div>

            <div className="field">
              <label>Phone Number</label>
              <input
                name="phone"
                value={profileForm.phone}
                onChange={handleProfileChange}
                placeholder="+92XXXXXXXXXX"
                pattern="[+0-9]{10,15}"
              />
            </div>

            <div className="field field-span">
              <label>Address Line 1</label>
              <input
                name="address_line1"
                value={profileForm.address_line1}
                onChange={handleProfileChange}
                placeholder="Street address, P.O. box"
              />
            </div>

            <div className="field field-span">
              <label>Address Line 2</label>
              <input
                name="address_line2"
                value={profileForm.address_line2}
                onChange={handleProfileChange}
                placeholder="Apartment, suite, unit, building, floor"
              />
            </div>

            <div className="field">
              <label>City</label>
              <input
                name="city"
                value={profileForm.city}
                onChange={handleProfileChange}
                placeholder="City"
              />
            </div>

            <div className="field">
              <label>Province</label>
              <select
                name="province"
                value={profileForm.province}
                onChange={handleProfileChange}
              >
                <option value="">Select Province</option>
                {provincesPK.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>

            <div className="field">
              <label>Postal Code</label>
              <input
                name="postal_code"
                value={profileForm.postal_code}
                onChange={handleProfileChange}
                placeholder="Postal code"
                pattern="[0-9]{5}"
              />
            </div>

            <div className="actions field-span">
              <button
                className="btn primary"
                type="submit"
                disabled={saving}
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </section>

        {/* Password Change */}
        <section className="card password-card">
          <h3>Change Password</h3>
          <form onSubmit={handlePasswordReset} className="form-grid">
            <div className="field">
              <label>Current Password *</label>
              <input
                type="password"
                value={passwords.old_password}
                onChange={(e) => setPasswords(p => ({ ...p, old_password: e.target.value }))}
                required
                placeholder="Enter your current password"
              />
            </div>

            <div className="field">
              <label>New Password *</label>
              <input
                type="password"
                value={passwords.new_password}
                onChange={(e) => setPasswords(p => ({ ...p, new_password: e.target.value }))}
                required
                minLength={6}
                placeholder="At least 6 characters"
                className={passwordErrors.new_password ? 'error' : ''}
              />
              {passwordErrors.new_password && (
                <span className="error-text">{passwordErrors.new_password}</span>
              )}
            </div>

            <div className="field">
              <label>Confirm New Password *</label>
              <input
                type="password"
                value={passwords.confirm_password}
                onChange={(e) => setPasswords(p => ({ ...p, confirm_password: e.target.value }))}
                required
                placeholder="Confirm your new password"
                className={passwordErrors.confirm_password ? 'error' : ''}
              />
              {passwordErrors.confirm_password && (
                <span className="error-text">{passwordErrors.confirm_password}</span>
              )}
            </div>

            <div className="actions">
              <button className="btn primary" type="submit">
                Update Password
              </button>
              <Link className="btn ghost" to="/forgot-password">
                Forgot Password?
              </Link>
            </div>
          </form>
        </section>

        {/* Order History */}
        <section className="card orders-card">
          <div className="orders-header">
            <h3>Order History</h3>
            <span className="muted">{orders.length} {orders.length === 1 ? "order" : "orders"}</span>
          </div>

          {orders.length === 0 ? (
            <div className="empty-orders">
              <i className="fas fa-shopping-bag"></i>
              <p>No orders yet</p>
              <Link className="btn primary" to="/products">
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="table-wrap">
              <table className="orders-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Total</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map(order => (
                    <tr key={order.id}>
                      <td>#{order.id}</td>
                      <td>{new Date(order.created_at).toLocaleDateString()}</td>
                      <td>
                        <span className={`status-badge ${order.status}`}>
                          {order.status}
                        </span>
                      </td>
                      <td>Rs {Number(order.total_amount).toFixed(2)}</td>
                      <td>
                        <div className="order-actions">
                          <button
                            className="btn tiny"
                            onClick={() => navigate(`/orders/${order.id}`)}
                          >
                            View Details
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Account;
