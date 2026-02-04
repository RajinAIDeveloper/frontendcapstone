import { NavLink } from "react-router-dom";
import "./header.css";

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand" aria-label="Little Lemon">
          <span className="brand-mark" aria-hidden="true">
            🍋
          </span>
          <span className="brand-text">Little Lemon</span>
        </div>
        <nav className="nav" aria-label="Primary">
          <NavLink to="/" end className="nav-link">
            Home
          </NavLink>
          <NavLink to="/booking" className="nav-link">
            Reserve a table
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

