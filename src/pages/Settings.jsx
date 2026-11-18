import { useNavigate } from "react-router-dom";

export default function Settings({ onLogout }) {
  const navigate = useNavigate();

  function logout() {
    navigate("/");
    onLogout();
  }

  return (
    <div className="settings-page">
      <h1>Settings</h1>

      <button className="primary-button" onClick={logout}>
        Log Out
      </button>
    </div>
  );
}
