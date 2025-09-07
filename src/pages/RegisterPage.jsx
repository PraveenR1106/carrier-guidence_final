import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import '../styles/enhanced.css';

const RegisterPage = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage("");

    if (password !== confirmPassword) {
      setMessage("Passwords do not match. Please try again.");
      setMessageType("error");
      setIsLoading(false);
      return;
    }

    if (password.length < 6) {
      setMessage("Password must be at least 6 characters long.");
      setMessageType("error");
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/users/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: username, email, password }),
      });

      const data = await response.json();
      if (response.ok) {
        setMessage("Account created successfully! Redirecting to login... 🎉");
        setMessageType("success");
        setTimeout(() => navigate("/login"), 2000);
      } else {
        setMessage(data.message || "Registration failed. Please try again.");
        setMessageType("error");
      }
    } catch (err) {
      setMessage(`Connection error: ${err.message}`);
      setMessageType("error");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="interactive-bg">
        <div className="floating-shape"></div>
        <div className="floating-shape"></div>
        <div className="floating-shape"></div>
      </div>
      
      <div className="auth-card">
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 className="auth-title">Join Career Advisor</h1>
          <p className="auth-subtitle">Create your account and start your career journey</p>
        </div>

        {message && (
          <div className={`message-${messageType}`}>
            {message}
          </div>
        )}

        <form className="auth-form" onSubmit={handleRegister}>
          <div className="form-group floating-label">
            <input
              className="form-input"
              type="text"
              placeholder=" "
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={isLoading}
            />
            <label>Full Name</label>
          </div>

          <div className="form-group floating-label">
            <input
              className="form-input"
              type="email"
              placeholder=" "
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
            />
            <label>Email Address</label>
          </div>

          <div className="form-group floating-label">
            <input
              className="form-input"
              type="password"
              placeholder=" "
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLoading}
              minLength="6"
            />
            <label>Password (min. 6 characters)</label>
          </div>

          <div className="form-group floating-label">
            <input
              className="form-input"
              type="password"
              placeholder=" "
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              disabled={isLoading}
            />
            <label>Confirm Password</label>
          </div>

          <button 
            className="auth-button" 
            type="submit" 
            disabled={isLoading}
          >
            {isLoading && <div className="loading-spinner"></div>}
            {isLoading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <div className="auth-divider">
          <span>Already have an account?</span>
        </div>

        <div style={{ textAlign: 'center' }}>
          <Link to="/login" className="auth-link">
            Sign in to your account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
