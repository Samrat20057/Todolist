
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { label: "DASHBOARD", path: "/" },
    { label: "ADD TASK", path: "/add-task" },
    { label: "TASKS", path: "/tasks" },
    { label: "COMPLETED", path: "/completed" },
    { label: "ABOUT", path: "/about" },
    { label: "PROFILE", path: "/profile" },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <Link
        to="/"
        className="navbar-logo"
        onClick={closeMenu}
      >
        TODO<span>.</span>
      </Link>

      <button
        className={`hamburger ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div className={`navbar-links ${menuOpen ? "show" : ""}`}>
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === "/"}
            onClick={closeMenu}
          >
            {link.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;
