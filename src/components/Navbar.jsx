import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { nav, brand } from "../data/content";
import "./Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header className={`navbar ${scrolled ? "is-scrolled" : ""}`}>
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <span className="navbar-mark" aria-hidden="true">§</span>
          <span className="navbar-brand-text">
            {brand.name}
            <small>{brand.role}</small>
          </span>
        </Link>

        <nav className="navbar-links" aria-label="Hauptnavigation">
          {nav.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              className={({ isActive }) =>
                "navbar-link" + (isActive && item.to !== "/#projekte" ? " is-active" : "")
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <Link to="/kontakt" className="btn btn-primary btn-sm navbar-cta" onClick={closeMenu}>
          Projekt anfragen
        </Link>

        <button
          className="navbar-toggle"
          aria-label={open ? "Menü schließen" : "Menü öffnen"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="navbar-mobile">
          {nav.map((item) => (
            <Link key={item.label} to={item.to} className="navbar-mobile-link" onClick={closeMenu}>
              {item.label}
            </Link>
          ))}
          <Link to="/kontakt" className="btn btn-primary navbar-mobile-cta" onClick={closeMenu}>
            Projekt anfragen
          </Link>
        </div>
      )}
    </header>
  );
}
