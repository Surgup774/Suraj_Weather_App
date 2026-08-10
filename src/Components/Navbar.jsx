import './Navbar.css';
import { NavLink } from "react-router-dom";

function Navbar({ theme, onThemeChange }) {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <span className="brand-icon">☁</span>
        <span className="brand-name">The Daily Sky</span>
      </div>

      <ul className="navbar-links">
        <li>
          <NavLink end className={({ isActive }) => (isActive ? "active" : "")} to="/">
            Home
          </NavLink>
        </li>
        <li>
          <NavLink className={({ isActive }) => (isActive ? "active" : "")} to="/about">
            About
          </NavLink>
        </li>
        <li>
          <NavLink className={({ isActive }) => (isActive ? "active" : "")} to="/contact">
            Contact
          </NavLink>
        </li>
      </ul>

      <div className="theme-switch">
        <span className={`theme-label ${theme === "dark" ? "active" : ""}`}>Dark</span>
        <button className={`theme-toggle ${theme}`} onClick={onThemeChange} aria-label="Toggle light and dark theme">
          <span className="toggle-thumb" />
        </button>
        <span className={`theme-label ${theme === "light" ? "active" : ""}`}>Light</span>
      </div>
    </nav>
  );
}

export default Navbar