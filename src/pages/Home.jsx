import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Reveal from "../components/Reveal";
import RegulationTicker from "../components/RegulationTicker";
import WordmarkReveal from "../components/WordmarkReveal";
import ServiceCard from "../components/ServiceCard";
import ProjectCard from "../components/ProjectCard";
import { brand, stats, services, projects, approach, contact } from "../data/content";
import "./Home.css";

export default function Home() {
  return (
    <>
      {/* ---------------- Wordmark reveal ---------------- */}
      <section className="tight">
        <div className="container">
          <Reveal as="div">
            <WordmarkReveal />
          </Reveal>
        </div>
      </section>

      {/* ---------------- Hero ---------------- */}
      <section className="hero tight">
        <div className="container hero-grid">
          <div>
            <motion.p
              className="kicker"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              IT-Security & Compliance Engineering
            </motion.p>

            <motion.h1
              className="hero-title text-balance"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
            >
              Software für Gesetze,
              <br />die es gerade erst gibt.
            </motion.h1>

            <motion.p
              className="hero-subtitle"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
            >
              {brand.founder} entwickelt KI-Lösungen, Webplattformen und
              Compliance-Software für Unternehmen in Deutschland — mit
              Schwerpunkt auf Regularien, für die der Markt noch kaum
              fertige Antworten hat: NIS2, DSGVO, AI Act, MiCA.
            </motion.p>

            <motion.div
              className="pill-row hero-pills"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28 }}
            >
              <span className="pill">Erstantwort innerhalb 48 Std.</span>
              <span className="pill">Transparenter Umfang & Preis</span>
              <span className="pill">Ein Ansprechpartner, keine Warteschleife</span>
            </motion.div>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.36 }}
            >
              <Link to="/leistungen" className="btn btn-primary">
                Leistungen ansehen <ArrowRight size={16} />
              </Link>
              <Link to="/kontakt" className="btn btn-ghost">
                Projekt besprechen
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <RegulationTicker />
          </motion.div>
        </div>
      </section>

      {/* ---------------- Stats ---------------- */}
      <section className="tight stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((s, i) => (
              <Reveal as="div" key={s.label} delay={i * 0.08} className="stat-card">
                <span className="stat-value">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="container"><hr className="divider" /></div>

      {/* ---------------- Services preview ---------------- */}
      <section>
        <div className="container">
          <Reveal as="div" className="section-head">
            <p className="kicker">Leistungen</p>
            <h2 className="text-balance">Vier Bereiche, ein Ansprechpartner</h2>
            <p>
              Von der ersten regulatorischen Einschätzung bis zur laufenden
              Wartung — jedes Projekt läuft durch dieselbe Person.
            </p>
          </Reveal>

          <div className="services-grid">
            {services.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>

          <Reveal as="div" delay={0.15} className="services-cta">
            <Link to="/leistungen" className="btn btn-ghost">
              Alle Leistungen im Detail <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---------------- Approach ---------------- */}
      <section className="approach-section">
        <div className="container approach-grid">
          <Reveal as="div" className="section-head approach-head">
            <p className="kicker">Arbeitsweise</p>
            <h2 className="text-balance">Wie ein Projekt bei Andrii-IT abläuft</h2>
          </Reveal>

          <div className="approach-list">
            {approach.map((item, i) => (
              <Reveal as="div" key={item.step} delay={i * 0.08} className="approach-item">
                <span className="approach-step">{item.step}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Projects ---------------- */}
      <section id="projekte">
        <div className="container">
          <Reveal as="div" className="section-head">
            <p className="kicker">Projekte</p>
            <h2 className="text-balance">Eigene Plattformen im Live-Betrieb</h2>
            <p>
              Kein Prototyp, sondern produktiv genutzte Software — als
              Beleg dafür, wie hier gearbeitet wird.
            </p>
          </Reveal>

          <div className="projects-grid">
            {projects.map((project, i) => (
              <ProjectCard key={project.name} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- CTA ---------------- */}
      <section className="cta-section">
        <div className="container">
          <Reveal as="div" className="cta-box">
            <div>
              <p className="kicker">§ Nächster Schritt</p>
              <h2 className="text-balance">
                Beschreiben Sie Ihr Vorhaben — die regulatorische
                Einschätzung kommt kostenlos dazu.
              </h2>
            </div>
            <div className="cta-actions">
              <Link to="/kontakt" className="btn btn-primary">
                Kontakt aufnehmen <ArrowRight size={16} />
              </Link>
              <a href={`mailto:${contact.email}`} className="btn btn-ghost">
                {contact.email}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
