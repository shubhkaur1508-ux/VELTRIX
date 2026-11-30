import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Auth.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email.trim() || !password) { setError("Please enter your email and password."); return; }
    login(email.trim());
    navigate("/");
  };

  return <main className="auth-page"><section className="auth-card">
    <p className="auth-brand">VELTRIX<span>.</span></p><h1>Welcome Back</h1><p className="auth-subtitle">Sign in to continue your journey.</p>
    <form onSubmit={handleSubmit}>
      <label htmlFor="login-email">Email Address</label><input id="login-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
      <label htmlFor="login-password">Password</label><input id="login-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter password" required />
      {error && <p className="auth-error">{error}</p>}
      <button className="auth-submit" type="submit">Sign In</button>
    </form>
    <p className="auth-switch">New to VELTRIX? <Link to="/signup">Create an account</Link></p>
  </section></main>;
}
