
export default function Login() {
  return (
    <div>
      <h1>CMU Recruiting Login</h1>

      <div className="content-card">
        <h2>Welcome</h2>

        <p>
          Coach and recruit authentication
          will be implemented here.
        </p>

        <input
          className="form-input"
          type="email"
          placeholder="Email"
          disabled
        />

        <input
          className="form-input"
          type="password"
          placeholder="Password"
          disabled
        />

        <button className="primary-button" disabled>
          Login
        </button>
      </div>
    </div>
  );
}
