import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "../components/Reveal";
import { brand, contact, principles } from "../data/content";
import "./About.css";

export default function About() {
  return (
    <>
      <section className="tight page-hero">
        <div className="container about-hero-grid">
          <Reveal as="div">
            <p className="kicker">Über mich</p>
            <h1 className="text-balance about-title">
              Ich baue Software für Gesetze, bevor der Markt eine fertige
              Lösung dafür hat.
            </h1>
            <p className="about-lead">
              Mein Name ist {brand.founder}. Ich arbeite als {brand.role}{" "}
              in {brand.city} — als Einzelunternehmer, ohne
              Agentur-Overhead zwischen Ihnen und dem Code.
            </p>
          </Reveal>

          <Reveal as="div" delay={0.1} className="about-quote-card card">
            <p className="about-quote">
              „Ein neues Gesetz löst zuerst Unsicherheit aus, dann eine
              Welle an halbfertigen Tools. Ich versuche, mit der
              zweiten Welle nicht zu warten.“
            </p>
            <span className="about-quote-attr">— {brand.founder}</span>
          </Reveal>
        </div>
      </section>

      <section>
        <div className="container about-body-grid">
          <Reveal as="article" className="about-article">
            <h2>Wie ich arbeite</h2>
            <p>
              Jedes Projekt beginnt mit einer fokussierten Recherche zur
              Rechtslage — nicht mit einem Technologie-Vorschlag. Erst
              wenn klar ist, welche Pflicht, welche Frist und welches
              Risiko tatsächlich vorliegen, folgt ein Ausführungsplan
              mit Meilensteinen, klarem Umfang und regelmäßigen
              Status-Updates.
            </p>
            <p>
              Ziel ist nicht technische Komplexität um ihrer selbst
              willen, sondern eine Lösung, die im Betrieb tatsächlich
              trägt — und bei der nächsten Gesetzesänderung nicht neu
              gebaut werden muss.
            </p>

            <h3>Schwerpunkte</h3>
            <ul className="about-list">
              <li>Web-Plattformen mit KI-gestützten Arbeitsabläufen</li>
              <li>Prozessautomatisierung für interne Abläufe</li>
              <li>Sicherheitsberatung und technische Umsetzung von Compliance-Vorgaben</li>
              <li>Datenbasierte Dashboards als Entscheidungsgrundlage</li>
            </ul>
          </Reveal>

          <Reveal as="aside" delay={0.1} className="about-aside card">
            <h3>Grundsätze</h3>
            <ul className="about-list compact">
              {principles.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <Link to="/kontakt" className="btn btn-primary about-aside-cta">
              Gespräch beginnen <ArrowRight size={16} />
            </Link>
            <a href={`mailto:${contact.email}`} className="about-aside-email">
              {contact.email}
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
