// src/components/seller/Settings.jsx
import React, { useState, useEffect } from 'react';
import './seller-style/settings.css';

export default function Settings() {
  const [adminData, setAdminData] = useState({
    currentEmail: '',
    currentPassword: '',
    newEmail: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState(1); // 1: verify current, 2: enter OTP, 3: set new credentials
  const [message, setMessage] = useState('');

  useEffect(() => {
    // Get current admin email from localStorage or API
    const savedEmail = localStorage.getItem('adminEmail');
    if (savedEmail) {
      setAdminData(prev => ({ ...prev, currentEmail: savedEmail }));
    }
  }, []);

  const handleInputChange = (field, value) => {
    setAdminData(prev => ({ ...prev, [field]: value }));
  };

  const verifyCurrentCredentials = async () => {
    try {
      const response = await fetch('http://localhost:8000/admin/verify-credentials', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: adminData.currentEmail,
          password: adminData.currentPassword
        })
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          // Send OTP to current email
          await sendOtp();
          setStep(2);
          setMessage('OTP sent to your current email address');
        } else {
          setMessage('Invalid current credentials');
        }
      }
    } catch (error) {
      setMessage('Error verifying credentials');
    }
  };

  const sendOtp = async () => {
    try {
      const response = await fetch('http://localhost:8000/admin/send-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email: adminData.currentEmail })
      });
      
      if (!response.ok) {
        setMessage('Error sending OTP');
      }
    } catch (error) {
      setMessage('Error sending OTP');
    }
  };

  const verifyOtp = async () => {
    try {
      const response = await fetch('http://localhost:8000/admin/verify-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: adminData.currentEmail,
          otp: otp
        })
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setStep(3);
          setMessage('');
        } else {
          setMessage('Invalid OTP');
        }
      }
    } catch (error) {
      setMessage('Error verifying OTP');
    }
  };

  const updateCredentials = async () => {
    if (adminData.newPassword !== adminData.confirmPassword) {
      setMessage('New passwords do not match');
      return;
    }

    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch('http://localhost:8000/admin/update-credentials', {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          currentEmail: adminData.currentEmail,
          newEmail: adminData.newEmail,
          newPassword: adminData.newPassword
        })
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setMessage('Credentials updated successfully');
          // Update localStorage
          localStorage.setItem('adminEmail', adminData.newEmail);
          setStep(1);
          setAdminData({
            currentEmail: adminData.newEmail,
            currentPassword: '',
            newEmail: '',
            newPassword: '',
            confirmPassword: ''
          });
        } else {
          setMessage('Error updating credentials');
        }
      }
    } catch (error) {
      setMessage('Error updating credentials');
    }
  };

  return (
    <div className="settings-page">
      <div className="settings-header">
        <h1>Admin Settings</h1>
        <p>Manage your admin account credentials</p>
      </div>

      <div className="settings-card">
        <div className="settings-section">
          <h2>Update Email & Password</h2>
          
          {step === 1 && (
            <div className="form-step">
              <div className="form-group">
                <label>Current Email</label>
                <input
                  type="email"
                  value={adminData.currentEmail}
                  onChange={(e) => handleInputChange('currentEmail', e.target.value)}
                  placeholder="Enter your current email"
                />
              </div>

              <div className="form-group">
                <label>Current Password</label>
                <input
                  type="password"
                  value={adminData.currentPassword}
                  onChange={(e) => handleInputChange('currentPassword', e.target.value)}
                  placeholder="Enter your current password"
                />
              </div>

              <button onClick={verifyCurrentCredentials} className="btn-primary">
                Verify & Continue
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="form-step">
              <div className="form-group">
                <label>Enter OTP</label>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter OTP sent to your email"
                  maxLength="6"
                />
                <small>Check your email for the verification code</small>
              </div>

              <div className="button-group">
                <button onClick={() => setStep(1)} className="btn-secondary">
                  Back
                </button>
                <button onClick={verifyOtp} className="btn-primary">
                  Verify OTP
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="form-step">
              <div className="form-group">
                <label>New Email</label>
                <input
                  type="email"
                  value={adminData.newEmail}
                  onChange={(e) => handleInputChange('newEmail', e.target.value)}
                  placeholder="Enter new email address"
                />
              </div>

              <div className="form-group">
                <label>New Password</label>
                <input
                  type="password"
                  value={adminData.newPassword}
                  onChange={(e) => handleInputChange('newPassword', e.target.value)}
                  placeholder="Enter new password"
                />
              </div>

              <div className="form-group">
                <label>Confirm New Password</label>
                <input
                  type="password"
                  value={adminData.confirmPassword}
                  onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                  placeholder="Confirm new password"
                />
              </div>

              <div className="button-group">
                <button onClick={() => setStep(2)} className="btn-secondary">
                  Back
                </button>
                <button onClick={updateCredentials} className="btn-primary">
                  Update Credentials
                </button>
              </div>
            </div>
          )}

          {message && (
            <div className={`message ${message.includes('success') ? 'success' : 'error'}`}>
              {message}
            </div>
          )}
        </div>

        <div className="settings-section">
          <h2>Security Information</h2>
          <div className="security-info">
            <div className="info-item">
              <i className="fas fa-shield-alt"></i>
              <div>
                <h4>Two-Factor Authentication</h4>
                <p>OTP verification is required for credential changes</p>
              </div>
            </div>
            
            <div className="info-item">
              <i className="fas fa-envelope"></i>
              <div>
                <h4>Email Verification</h4>
                <p>All changes are verified through email confirmation</p>
              </div>
            </div>
            
            <div className="info-item">
              <i className="fas fa-history"></i>
              <div>
                <h4>Change History</h4>
                <p>All credential changes are logged for security</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}