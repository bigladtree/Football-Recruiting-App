
export default function Login({ onLogin }) {
  return (
    <div className="login-page">
      <h1>CMU Recruiting Login</h1>

      <div className="content-card">
        <h2>Welcome</h2>

        <input
          className="form-input"
          type="email"
          placeholder="Email"
        />

        <input
          className="form-input"
          type="password"
          placeholder="Password"
        />

        <button className="primary-button" onClick={onLogin}>
          Login
        </button>
      </div>
    </div>
  );
}
