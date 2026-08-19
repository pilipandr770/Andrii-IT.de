import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import Reveal from "../components/Reveal";
import ServiceCard from "../components/ServiceCard";
import { services, principles } from "../data/content";
import "./Services.css";

export default function Services() {
  return (
    <>
      <section className="tight page-hero">
        <div className="container">
          <Reveal as="div" className="section-head">
            <p className="kicker">Leistungen</p>
            <h1 className="text-balance">
              Vier Leistungsfelder, ein Anspruch: Software, die vor der
              nächsten Prüfung bereits Bestand hat.
            </h1>
            <p>
              Jedes Projekt beginnt mit derselben Frage: welches Gesetz,
              welche Norm betrifft dieses Vorhaben wirklich? Erst danach
              folgt die technische Umsetzung.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="tight">
        <div className="container">
          <div className="services-grid-full">
            {services.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} expanded />
            ))}
          </div>
        </div>
      </section>

      <div className="container"><hr className="divider" /></div>

      <section>
        <div className="container principles-grid">
          <Reveal as="div" className="section-head principles-head">
            <p className="kicker">Grundsätze</p>
            <h2 className="text-balance">Woran sich jedes Projekt hält</h2>
          </Reveal>

          <ul className="principles-list">
            {principles.map((p, i) => (
              <Reveal as="li" key={p} delay={i * 0.06} className="principle-item">
                <Check size={17} />
                <span>{p}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="tight">
        <div className="container">
          <Reveal as="div" className="cta-box services-cta-box">
            <div>
              <p className="kicker">Kostenlose Ersteinschätzung</p>
              <h2 className="text-balance">
                Beschreiben Sie kurz Ihr Vorhaben — Sie erhalten eine
                realistische Zeit- und Kosteneinschätzung.
              </h2>
            </div>
            <Link to="/kontakt" className="btn btn-primary">
              Anfrage senden <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
