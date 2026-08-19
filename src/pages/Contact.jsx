import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import Reveal from "../components/Reveal";
import { contact } from "../data/content";
import "./Contact.css";

const initialForm = { name: "", email: "", topic: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      form.topic ? `Projektanfrage: ${form.topic}` : "Projektanfrage über die Website"
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nE-Mail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <section className="tight page-hero">
        <div className="container">
          <Reveal as="div" className="section-head">
            <p className="kicker">Kontakt</p>
            <h1 className="text-balance">Schreiben Sie mir kurz, worum es geht.</h1>
            <p>
              Diese Seite hat keinen eigenen Server im Hintergrund — das
              Formular öffnet Ihr E-Mail-Programm mit einem
              vorausgefüllten Entwurf. Alternativ erreichen Sie mich
              direkt per E-Mail oder Telefon.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="tight">
        <div className="container contact-grid">
          <Reveal as="div" className="contact-info-list">
            <div className="contact-info-item">
              <Mail size={18} />
              <div>
                <h3>E-Mail</h3>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </div>
            </div>
            <div className="contact-info-item">
              <Phone size={18} />
              <div>
                <h3>Telefon</h3>
                <a href={`tel:${contact.phoneHref}`}>{contact.phone}</a>
                <span className="contact-hint">{contact.hours}</span>
              </div>
            </div>
            <div className="contact-info-item">
              <MapPin size={18} />
              <div>
                <h3>Adresse</h3>
                <span>{contact.addressLines.join(", ")}</span>
              </div>
            </div>
            <div className="contact-info-item">
              <Clock size={18} />
              <div>
                <h3>Erreichbarkeit</h3>
                <span>Remote-first, Antwort in der Regel innerhalb von 48 Stunden.</span>
              </div>
            </div>
          </Reveal>

          <Reveal as="form" delay={0.1} className="contact-form card" onSubmit={handleSubmit}>
            <div className="form-row">
              <label htmlFor="name">Name</label>
              <input
                id="name" name="name" type="text" required
                autoComplete="name" value={form.name} onChange={handleChange}
                placeholder="Ihr vollständiger Name"
              />
            </div>
            <div className="form-row">
              <label htmlFor="email">E-Mail</label>
              <input
                id="email" name="email" type="email" required
                autoComplete="email" value={form.email} onChange={handleChange}
                placeholder="name@unternehmen.de"
              />
            </div>
            <div className="form-row">
              <label htmlFor="topic">Thema</label>
              <input
                id="topic" name="topic" type="text"
                value={form.topic} onChange={handleChange}
                placeholder="z. B. NIS2-Audit, Website, KI-Assistent"
              />
            </div>
            <div className="form-row">
              <label htmlFor="message">Nachricht</label>
              <textarea
                id="message" name="message" rows={5} required
                value={form.message} onChange={handleChange}
                placeholder="Kurz beschrieben: worum geht es, welche Frist ist relevant?"
              />
            </div>
            <button type="submit" className="btn btn-primary contact-submit">
              Per E-Mail senden <Send size={15} />
            </button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
