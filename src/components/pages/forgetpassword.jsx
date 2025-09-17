import React, { useState, useEffect } from "react";
import "../style/forgetpassword.css";

const API_URL = "http://127.0.0.1:8000/api/v1";

export default function ForgotPassword() {
  const [step, setStep] = useState(1); // 1=email, 2=otp+password
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [countdown, setCountdown] = useState(120); // 2 minutes countdown
  const [canResend, setCanResend] = useState(false);

  // Countdown timer effect
  useEffect(() => {
    let timer;
    if (step === 2 && countdown > 0) {
      timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    } else if (countdown === 0) {
      setCanResend(true);
    }
    return () => clearInterval(timer);
  }, [step, countdown]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const showMessage = (type, text, duration = 3000) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: '', text: '' }), duration);
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password) => {
    return password.length >= 6;
  };

  const sendOtp = async () => {
    if (!validateEmail(email)) {
      showMessage('error', 'Please enter a valid email address');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/auth/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok) {
        // Note: Backend returns 200 even if email doesn't exist (for security)
        showMessage('error', data.detail || 'Failed to send OTP');
        return;
      }

      showMessage('success', 'If the email exists, OTP has been sent!');
      setStep(2);
      setCountdown(120);
      setCanResend(false);
    } catch (err) {
      console.error("Error sending OTP:", err);
      showMessage('error', 'Error sending OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async () => {
    if (!validatePassword(newPassword)) {
      showMessage('error', 'Password must be at least 6 characters long');
      return;
    }

    if (newPassword !== confirmPassword) {
      showMessage('error', 'Passwords do not match');
      return;
    }

    if (otp.length !== 6) {
      showMessage('error', 'OTP must be 6 digits');
      return;
    }

    if (countdown === 0) {
      showMessage('error', 'OTP has expired. Please request a new one.');
      return;
    }

    setLoading(true);
    try {
      // Use the correct endpoint: reset-password-otp (not reset-password)
      const res = await fetch(`${API_URL}/auth/reset-password-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          otp,
          new_password: newPassword,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (res.status === 400) {
          showMessage('error', data.detail || 'Invalid or expired OTP');
        } else if (res.status === 404) {
          showMessage('error', 'User not found');
        } else {
          throw new Error(data.detail || "Failed to reset password");
        }
        return;
      }

      showMessage('success', 'Password reset successfully! Redirecting to login...');
      setTimeout(() => {
        window.location.href = "/login";
      }, 2000);
    } catch (err) {
      console.error("Error resetting password:", err);
      showMessage('error', 'Error resetting password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const resendOtp = async () => {
    if (!canResend) {
      showMessage('error', 'Please wait until OTP expires before resending');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/auth/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok) {
        showMessage('error', data.detail || 'Failed to resend OTP');
        return;
      }

      showMessage('success', 'OTP resent to your email!');
      setCountdown(120);
      setCanResend(false);
      setOtp(''); // Clear previous OTP
    } catch (err) {
      console.error("Error resending OTP:", err);
      showMessage('error', 'Error resending OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const changeEmail = () => {
    setStep(1);
    setOtp('');
    setNewPassword('');
    setConfirmPassword('');
    setCountdown(120);
    setCanResend(false);
  };

  return (
    <div className="forgot-container">
      <div className="forgot-box">
        <h2 className="forgot-title">Forgot Password</h2>

        {/* Message Display */}
        {message.text && (
          <div className={`message ${message.type}`}>
            {message.text}
          </div>
        )}

        {step === 1 ? (
          <>
            <div className="input-group">
              <input
                type="email"
                placeholder="Enter your registered email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="forgot-input"
                disabled={loading}
              />
            </div>
            <button 
              onClick={sendOtp} 
              className="forgot-btn forgot-btn-blue"
              disabled={loading}
            >
              {loading ? 'Sending OTP...' : 'Send OTP'}
            </button>
            
            <div className="forgot-links">
              <a href="/login" className="forgot-link">Back to Login</a>
              <a href="/signup" className="forgot-link">Create New Account</a>
            </div>
          </>
        ) : (
          <>
            <div className="input-group">
              <input
                type="text"
                placeholder="Enter 6-digit OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                className="forgot-input"
                maxLength={6}
                disabled={loading}
              />
            </div>

            {countdown > 0 && (
              <div className="otp-timer">
                ⏰ OTP expires in: {formatTime(countdown)}
              </div>
            )}

            {countdown === 0 && (
              <div className="otp-expired">
                ❌ OTP expired. Please request a new one.
              </div>
            )}

            <div className="input-group password-group">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="New Password (min 6 characters)"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="forgot-input"
                disabled={loading}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                disabled={loading}
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>

            <div className="input-group password-group">
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="forgot-input"
                disabled={loading}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                disabled={loading}
              >
                {showConfirmPassword ? '🙈' : '👁️'}
              </button>
            </div>

            <button
              onClick={resetPassword}
              className="forgot-btn forgot-btn-green"
              disabled={loading || countdown === 0 || newPassword !== confirmPassword}
            >
              {loading ? 'Resetting Password...' : 'Reset Password'}
            </button>

            <div className="otp-actions">
              <button 
                onClick={resendOtp} 
                className="resend-otp"
                disabled={loading || !canResend}
              >
                {loading ? 'Resending...' : 'Resend OTP'}
              </button>
              <button 
                onClick={changeEmail} 
                className="change-email"
                disabled={loading}
              >
                Change Email
              </button>
            </div>

            <div className="forgot-links">
              <a href="/login" className="forgot-link">Back to Login</a>
            </div>
          </>
        )}
      </div>
    </div>
  );
}