import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Auth.css";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    if (password.length < 6) { setError("Use at least 6 characters for this demo password."); return; }
    if (password !== confirm) { setError("The passwords do not match."); return; }
    signup(name.trim(), email.trim());
    navigate("/");
  };

  return <main className="auth-page"><section className="auth-card">
    <p className="auth-brand">VELTRIX<span>.</span></p><h1>Create Account</h1><p className="auth-subtitle">Join the VELTRIX experience.</p>
    <form onSubmit={handleSubmit}>
      <label htmlFor="signup-name">Full Name</label><input id="signup-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" required />
      <label htmlFor="signup-email">Email Address</label><input id="signup-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
      <label htmlFor="signup-password">Password</label><input id="signup-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 6 characters" required />
      <label htmlFor="signup-confirm">Confirm Password</label><input id="signup-confirm" type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Repeat password" required />
      {error && <p className="auth-error">{error}</p>}
      <button className="auth-submit" type="submit">Create Account</button>
    </form>
    <p className="auth-switch">Already registered? <Link to="/login">Sign in</Link></p>
  </section></main>;
}
