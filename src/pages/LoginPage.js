import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import '../styles/enhanced.css';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage("");
    
    try {
      const response = await fetch("http://localhost:5000/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      if (response.ok) {
        login(data.user);
        setMessage(`Welcome back, ${data.user.name}! 🎉`);
        setMessageType("success");
        setTimeout(() => navigate("/home"), 1500);
      } else {
        setMessage(data.message || "Login failed. Please check your credentials.");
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
          <h1 className="auth-title">Welcome Back</h1>
          <p className="auth-subtitle">Sign in to your career advisor account</p>
        </div>

        {message && (
          <div className={`message-${messageType}`}>
            {message}
          </div>
        )}

        <form className="auth-form" onSubmit={handleLogin}>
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
            />
            <label>Password</label>
          </div>

          <button 
            className="auth-button" 
            type="submit" 
            disabled={isLoading}
          >
            {isLoading && <div className="loading-spinner"></div>}
            {isLoading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <div className="auth-divider">
          <span>New to Career Advisor?</span>
        </div>

        <div style={{ textAlign: 'center' }}>
          <Link to="/register" className="auth-link">
            Create your account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
