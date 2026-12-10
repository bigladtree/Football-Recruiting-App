import { useState } from "react";
import "./Login.css";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  function handleLogin() {
    if (email.trim() === "") {
      alert("Please enter your email.");
      return;
    }
    if (!email.includes("@")){
      alert("Please enter a valid email address containing @.");
      return;
    }

    if (password === "") {
      alert("Please enter your password.");
      return;
    }

    if (password.length < 5) {
      alert("Password must be at least 5 characters long.");
      return;
    }

    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      alert("Password must contain at least one special character.");
      return;
    }
    localStorage.setItem("userEmail", email.trim());

    onLogin();
  }

  return (
    <div className="login-page">
      <h1>CMU Football Recruit Login</h1>

      <div className="content-card">
        <h2>Welcome!</h2>

        <input
          className="form-input"
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <input
          className="form-input"
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button className="primary-button" onClick={handleLogin}>
          Login
        </button>
        <button className="signup-button" onClick={() => alert("Sign Up page coming soon!")}>
          New here? Sign Up!
        </button>
      </div>
    </div>
  );
}
