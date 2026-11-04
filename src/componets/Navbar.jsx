
import { NavLink } from "react-router-dom";
import {
  House,
  UserRound,
  Folder,
  ListChecks,
  Settings
} from "lucide-react";

const tabs = [
  { name: "Account", path: "/account", icon: UserRound },
  { name: "Files", path: "/files", icon: Folder },
  { name: "Home", path: "/", icon: House },
  { name: "To-Do", path: "/todo", icon: ListChecks },
  { name: "Settings", path: "/settings", icon: Settings }
];

export default function Navbar() {
  return (
    <nav className="bottom-nav">
      {tabs.map(({ name, path, icon: Icon }) => (
        <NavLink
          key={name}
          to={path}
          end={path === "/"}
          className={({ isActive }) =>
            `nav-item ${isActive ? "active" : ""} ${
              name === "Home" ? "home-tab" : ""
            }`
          }
        >
          <div className="nav-icon">
            <Icon size={23} />
          </div>
          <span>{name}</span>
        </NavLink>
      ))}
    </nav>
  );
}
