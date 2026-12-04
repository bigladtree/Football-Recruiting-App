import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./componets/Navbar";
import Home from "./pages/Home";
import Account from "./pages/Account";
import Files from "./pages/Files";
import Todo from "./pages/Todo";
import Settings from "./pages/Settings";
import Login from "./pages/Login";

import "./App.css";

// Device-level preferences until account storage is connected.
const defaultPreferences = {
  darkMode: false,
  recruitingUpdates: true,
  taskReminders: true,
  emailNotifications: false,
};

const preferencesKey = "cmu-recruiting-preferences";

function loadPreferences() {
  try {
    const saved = JSON.parse(localStorage.getItem(preferencesKey));
    const preferences = { ...defaultPreferences };
    for (const key of Object.keys(defaultPreferences)) {
      if (typeof saved?.[key] === "boolean") preferences[key] = saved[key];
    }
    return preferences;
  } catch {
    return { ...defaultPreferences };
  }
}

function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  const [preferences, setPreferences] = useState(loadPreferences);

  useEffect(() => {
    document.documentElement.dataset.theme = preferences.darkMode ? "dark" : "light";
    try {
      localStorage.setItem(preferencesKey, JSON.stringify(preferences));
    } catch {
      // The settings still work for this session if browser storage is blocked.
    }
  }, [preferences]);

  function changePreference(key, value) {
    setPreferences((previous) => ({ ...previous, [key]: value }));
  }

  if (!loggedIn) {
    return <Login onLogin={() => setLoggedIn(true)} />;
  }

  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/account" element={<Account />} />
        <Route path="/files" element={<Files />} />
        <Route path="/todo" element={<Todo />} />
        <Route path="/settings" element={<Settings
          onLogout={() => setLoggedIn(false)}
          preferences={preferences}
          onPreferenceChange={changePreference}
          onReset={() => setPreferences({ ...defaultPreferences })}
        />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;
