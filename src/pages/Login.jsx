import { useState } from "react";
export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  function handleLogin() {
    if (email.trim() === "") {
      alert("Please enter your email.");
      return;
    }

    localStorage.setItem("userEmail", email.trim());

    onLogin();
  }

  return (
    <div className="login-page">
      <h1>CMU Recruiting Login</h1>

      <div className="content-card">
        <h2>Welcome</h2>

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
        />

        <button className="primary-button" onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  );
}
