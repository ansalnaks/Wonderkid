import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { FaStar, FaSearch, FaUser, FaPlay } from "react-icons/fa";
import "../../styles/navbar.css";

const links = [
  { name: "Home", href: "#home" },
  { name: "Alphabets", href: "#alphabets" },
  { name: "Numbers", href: "#numbers" },
  { name: "Activities", href: "#activities" },
  { name: "Colours & Shapes", href: "#colors" },
  { name: "Memory Game", href: "#memory" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="wk-navbar">
      <div className="wk-nav-container">
        <a href="#home" className="wk-logo" onClick={closeMenu}>
          <span className="wk-logo-star"><FaStar /></span>
          <span className="wk-logo-text">
            Wonder<span className="wk-logo-highlight">Kids</span>
          </span>
        </a>

        <nav className={`wk-nav-links ${menuOpen ? "active" : ""}`}>
          {links.map((l, i) => (
            <a key={l.name} href={l.href} onClick={closeMenu}
               className={i === 0 ? "wk-nav-link active" : "wk-nav-link"}>
              {l.name}
            </a>
          ))}
          <a href="#login" className="wk-mobile-login" onClick={closeMenu}>
            <FaUser /> Login
          </a>
          <a href="#activities" className="wk-mobile-play" onClick={closeMenu}>
            Let's Play! <FaPlay />
          </a>
        </nav>

        <div className="wk-nav-actions">
          <button className="wk-search-btn" aria-label="Search"><FaSearch /></button>
          <a href="#login" className="wk-login-btn"><FaUser /> Login</a>
          <a href="#activities" className="wk-play-btn">Let's Play! <FaPlay /></a>
        </div>

        <button className="wk-menu-toggle" aria-label="Toggle navigation"
                aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </header>
  );
}