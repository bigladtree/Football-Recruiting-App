
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Account from "./pages/Account";
import Files from "./pages/Files";
import Todo from "./pages/Todo";
import Settings from "./pages/Settings";

import "./App.css";

function App() {
  return (
    <BrowserRouter>

      <nav className="bottom-nav">
        <Link to="/account">Account</Link>
        <Link to="/files">Files</Link>
        <Link to="/">Home</Link>
        <Link to="/todo">To-Do</Link>
        <Link to="/settings">Settings</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/account" element={<Account />} />
        <Route path="/files" element={<Files />} />
        <Route path="/todo" element={<Todo />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;