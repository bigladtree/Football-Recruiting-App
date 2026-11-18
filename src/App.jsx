import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./componets/Navbar";
import Home from "./pages/Home";
import Account from "./pages/Account";
import Files from "./pages/Files";
import Todo from "./pages/Todo";
import Settings from "./pages/Settings";
import Login from "./pages/Login";

import "./App.css";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);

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
        <Route path="/settings" element={<Settings onLogout={() => setLoggedIn(false)} />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;
