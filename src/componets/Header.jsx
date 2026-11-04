
import { Bell, GraduationCap } from "lucide-react";

export default function Header() {
  return (
    <header className="app-header">
      <div className="header-brand">
        <div className="brand-logo">
          <GraduationCap size={25} />
        </div>

        <div>
          <h2>CMU Recruiting</h2>
          <p>Football Recruiting Portal</p>
        </div>
      </div>

      <Bell size={23} />
    </header>
  );
}
