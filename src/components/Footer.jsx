import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import { brand, contact, nav } from "../data/content";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <span className="navbar-mark" aria-hidden="true">§</span>
          <p className="footer-tagline">
            Compliance-first Softwareentwicklung aus Frankfurt am Main —
            {" "}KI, Web und Sicherheitsberatung für neue Regularien.
          </p>
        </div>

        <div className="footer-col">
          <span className="eyebrow-mono">Navigation</span>
          <ul>
            {nav.map((item) => (
              <li key={item.label}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <span className="eyebrow-mono">Kontakt</span>
          <ul className="footer-contact">
            <li>
              <Mail size={15} />
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
            <li>
              <Phone size={15} />
              <a href={`tel:${contact.phoneHref}`}>{contact.phone}</a>
            </li>
            <li>
              <MapPin size={15} />
              <span>{contact.addressLines.join(", ")}</span>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <span className="eyebrow-mono">Rechtliches</span>
          <ul>
            <li><Link to="/impressum">Impressum</Link></li>
            <li><Link to="/datenschutz">Datenschutzerklärung</Link></li>
            <li><Link to="/agb">AGB</Link></li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {year} {brand.founder} · {brand.name}</span>
        <span>Gemäß § 5 TMG registriert in Frankfurt am Main</span>
      </div>
    </footer>
  );
}
