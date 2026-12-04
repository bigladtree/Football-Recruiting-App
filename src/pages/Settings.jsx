import { Link, useNavigate } from "react-router-dom";
import {
  UserRound, Bell, Mail, Moon, House, Folder, ListChecks,
  ChevronRight, CircleHelp, Info, LogOut, RotateCcw
} from "lucide-react";
import "./Settings.css";

// A reusable row for links to other pages.
function SettingsLink({ icon: Icon, title, description, to }) {
  return (
    <Link className="settings-row" to={to}>
      <Icon className="settings-icon" size={22} aria-hidden="true" />
      <span className="settings-row-text">
        <strong>{title}</strong>
        <small>{description}</small>
      </span>
      <ChevronRight className="settings-chevron" size={19} aria-hidden="true" />
    </Link>
  );
}

// A reusable switch for each preference.
function SettingsToggle({ icon: Icon, title, description, checked, onChange }) {
  return (
    <label className="settings-row settings-toggle-row">
      <Icon className="settings-icon" size={22} aria-hidden="true" />
      <span className="settings-row-text">
        <strong>{title}</strong>
        <small>{description}</small>
      </span>
      <input
        className="settings-switch"
        type="checkbox"
        role="switch"
        aria-label={title}
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
    </label>
  );
}

function SettingsInfo({ icon: Icon, title, children }) {
  return (
    <details className="settings-details">
      <summary className="settings-row">
        <Icon className="settings-icon" size={22} aria-hidden="true" />
        <span className="settings-row-text"><strong>{title}</strong></span>
        <ChevronRight className="settings-chevron" size={19} aria-hidden="true" />
      </summary>
      <div className="settings-details-content">{children}</div>
    </details>
  );
}

export default function Settings({ onLogout, preferences, onPreferenceChange, onReset }) {
  const navigate = useNavigate();

  function logout() {
    if (window.confirm("Are you sure you want to log out?")) {
      navigate("/", { replace: true });
      onLogout();
    }
  }

  function resetSettings() {
    if (window.confirm("Reset your settings to their defaults?")) {
      onReset();
    }
  }

  return (
    <main className="settings-page">
      <header className="settings-heading">
        <p className="settings-brand">CMU RECRUITING</p>
        <h1>Settings</h1>
        <p>Manage your account and app preferences.</p>
      </header>

      <section className="settings-section" aria-labelledby="settings-account">
        <h2 id="settings-account">Your account</h2>
        <div className="settings-group">
          <SettingsLink icon={UserRound} title="Account & profile"
            description="Go to your account page" to="/account" />
        </div>
      </section>

      <section className="settings-section" aria-labelledby="settings-notifications">
        <h2 id="settings-notifications">Notifications</h2>
        <div className="settings-group">
          <SettingsToggle icon={Bell} title="Recruiting updates"
            description="New posts and recruiting activity"
            checked={preferences.recruitingUpdates}
            onChange={(value) => onPreferenceChange("recruitingUpdates", value)} />
          <SettingsToggle icon={ListChecks} title="Task reminders"
            description="Reminders for upcoming to-do items"
            checked={preferences.taskReminders}
            onChange={(value) => onPreferenceChange("taskReminders", value)} />
          <SettingsToggle icon={Mail} title="Email notifications"
            description="Receive updates by email"
            checked={preferences.emailNotifications}
            onChange={(value) => onPreferenceChange("emailNotifications", value)} />
        </div>
        <p className="settings-note">Preferences are saved on this device. Notification delivery is not connected yet.</p>
      </section>

      <section className="settings-section" aria-labelledby="settings-appearance">
        <h2 id="settings-appearance">Appearance</h2>
        <div className="settings-group">
          <SettingsToggle icon={Moon} title="Dark mode"
            description="Use a darker theme throughout the app"
            checked={preferences.darkMode}
            onChange={(value) => onPreferenceChange("darkMode", value)} />
        </div>
      </section>

      <section className="settings-section" aria-labelledby="settings-navigation">
        <h2 id="settings-navigation">Quick navigation</h2>
        <div className="settings-group">
          <SettingsLink icon={House} title="Home" description="View and create posts" to="/" />
          <SettingsLink icon={Folder} title="Files" description="Upload and organize files" to="/files" />
          <SettingsLink icon={ListChecks} title="To-Do" description="Go to your task list" to="/todo" />
        </div>
      </section>

      <section className="settings-section" aria-labelledby="settings-support">
        <h2 id="settings-support">Help & support</h2>
        <div className="settings-group">
          <SettingsInfo icon={CircleHelp} title="How to use the app">
            Use Home to create posts, Files to upload and organize documents,
            Account to access your profile, and To-Do to access your tasks.
          </SettingsInfo>
          <SettingsInfo icon={Info} title="About CMU Recruiting">
            A Central Michigan University Senior Design project for the CMU Football Team.
            This is a prototype of the football recruiting portal.
          </SettingsInfo>
          <button type="button" className="settings-row settings-action" onClick={resetSettings}>
            <RotateCcw className="settings-icon" size={22} aria-hidden="true" />
            <span className="settings-row-text"><strong>Reset preferences</strong></span>
            <ChevronRight className="settings-chevron" size={19} aria-hidden="true" />
          </button>
        </div>
      </section>

      <section className="settings-section" aria-labelledby="settings-login">
        <h2 id="settings-login">Login</h2>
        <div className="settings-group">
          <button type="button" className="settings-row settings-action settings-logout" onClick={logout}>
            <LogOut size={22} aria-hidden="true" />
            <span className="settings-row-text"><strong>Log out</strong></span>
            <ChevronRight size={19} aria-hidden="true" />
          </button>
        </div>
      </section>
    </main>
  );
}
