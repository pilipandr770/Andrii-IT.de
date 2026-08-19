import Reveal from "../components/Reveal";
import { brand, contact } from "../data/content";
import "./Legal.css";

export default function Privacy() {
  return (
    <section className="tight legal-page">
      <div className="container legal-container">
        <Reveal as="div" className="section-head">
          <p className="kicker">Rechtliches</p>
          <h1>Datenschutzerklärung</h1>
          <p>Stand: August 2026</p>
        </Reveal>

        <Reveal as="div" delay={0.05} className="legal-block">
          <h2>1. Einleitung</h2>
          <p>
            {brand.name} ("wir", "uns" oder "unser") respektiert Ihre
            Privatsphäre und verpflichtet sich, Ihre personenbezogenen
            Daten zu schützen. Diese Datenschutzerklärung informiert
            Sie darüber, wie wir Ihre personenbezogenen Daten beim
            Besuch unserer Website verarbeiten, und über Ihre Rechte
            gemäß geltendem Datenschutzrecht.
          </p>
        </Reveal>

        <Reveal as="div" delay={0.08} className="legal-block">
          <h2>2. Welche Daten wir erheben</h2>
          <p>
            Wir können folgende Kategorien personenbezogener Daten
            erheben, verwenden, speichern und übertragen:
          </p>
          <ul>
            <li><strong>Identitätsdaten</strong> — Vor- und Nachname bzw. ein vergleichbares Identifikationsmerkmal.</li>
            <li><strong>Kontaktdaten</strong> — E-Mail-Adresse und Telefonnummer.</li>
            <li><strong>Technische Daten</strong> — IP-Adresse, Browsertyp und -version, Zeitzone, Betriebssystem und vergleichbare Informationen über das verwendete Endgerät.</li>
            <li><strong>Nutzungsdaten</strong> — Informationen darüber, wie Sie unsere Website nutzen.</li>
          </ul>
        </Reveal>

        <Reveal as="div" delay={0.1} className="legal-block">
          <h2>3. Wie wir Ihre Daten verwenden</h2>
          <p>
            Wir verwenden Ihre personenbezogenen Daten nur, wenn das
            Gesetz es erlaubt. Insbesondere in folgenden Fällen:
          </p>
          <ul>
            <li>
              Zur Bearbeitung Ihrer Kontakt- oder Projektanfrage —
              Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO
              (vorvertragliche Maßnahmen) bzw. Art. 6 Abs. 1 lit. f
              DSGVO (berechtigtes Interesse an der Beantwortung Ihrer
              Anfrage).
            </li>
            <li>Zur Pflege der Geschäftsbeziehung mit Ihnen (Art. 6 Abs. 1 lit. b DSGVO).</li>
            <li>Zur Verbesserung unserer Website und unserer Leistungen.</li>
          </ul>
        </Reveal>

        <Reveal as="div" delay={0.11} className="legal-block">
          <h2>4. Cookies, Tracking und Hosting</h2>
          <p>
            Diese Website ist rein statisch, verwendet keine
            Analyse- oder Marketing-Tools und setzt keine Cookies zu
            Tracking- oder Marketingzwecken. Das Kontaktformular
            überträgt keine Daten an einen Server, sondern öffnet Ihr
            lokales E-Mail-Programm mit einer vorausgefüllten
            Nachricht (mailto:) — es findet keine serverseitige
            Speicherung Ihrer Formulareingaben statt.
          </p>
          <p>
            Alle auf dieser Seite eingebundenen Schriftarten sind
            lokal gehostet; es findet keine Verbindung zu externen
            Schriftarten-Servern (z. B. Google Fonts) statt, sodass
            beim Laden der Seite keine personenbezogenen Daten wie
            Ihre IP-Adresse an Dritte übertragen werden.
          </p>
          <p>
            Diese Website wird bei einem Hosting-Anbieter betrieben,
            der beim Seitenaufruf technisch bedingt Server-Logfiles
            (z. B. IP-Adresse, Zeitstempel, aufgerufene Datei) zur
            Sicherstellung des Betriebs verarbeitet
            (Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO, berechtigtes
            Interesse an einem sicheren und stabilen Betrieb der
            Website). Mit dem Hosting-Anbieter besteht, soweit
            erforderlich, ein Vertrag zur Auftragsverarbeitung nach
            Art. 28 DSGVO.
          </p>
        </Reveal>

        <Reveal as="div" delay={0.12} className="legal-block">
          <h2>5. Datensicherheit</h2>
          <p>
            Wir haben angemessene technische und organisatorische
            Maßnahmen getroffen, um zu verhindern, dass Ihre
            personenbezogenen Daten versehentlich verloren gehen,
            unbefugt genutzt oder abgerufen, verändert oder
            offengelegt werden.
          </p>
        </Reveal>

        <Reveal as="div" delay={0.14} className="legal-block">
          <h2>6. Ihre Rechte</h2>
          <p>
            Nach geltendem Datenschutzrecht haben Sie unter anderem
            das Recht auf:
          </p>
          <ul>
            <li>Auskunft über Ihre gespeicherten personenbezogenen Daten (Art. 15 DSGVO).</li>
            <li>Berichtigung unrichtiger personenbezogener Daten (Art. 16 DSGVO).</li>
            <li>Löschung Ihrer personenbezogenen Daten (Art. 17 DSGVO).</li>
            <li>Widerspruch gegen die Verarbeitung Ihrer Daten (Art. 21 DSGVO).</li>
            <li>Einschränkung der Verarbeitung Ihrer Daten (Art. 18 DSGVO).</li>
            <li>Datenübertragbarkeit (Art. 20 DSGVO).</li>
            <li>Widerruf einer erteilten Einwilligung mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO).</li>
            <li>
              Beschwerde bei einer Datenschutz-Aufsichtsbehörde (Art. 77
              DSGVO) — zuständig ist z. B. der Hessische Beauftragte
              für Datenschutz und Informationsfreiheit, sofern Sie
              keine andere Aufsichtsbehörde Ihres Wohnorts bevorzugen.
            </li>
          </ul>
        </Reveal>

        <Reveal as="div" delay={0.16} className="legal-block">
          <h2>7. Kontakt</h2>
          <p>
            Bei Fragen zu dieser Datenschutzerklärung oder unseren
            Datenschutzpraktiken erreichen Sie uns unter:
          </p>
          <p>
            E-Mail: {contact.email}
            <br />
            Telefon: {contact.phone}
            <br />
            Adresse: {contact.addressLines.join(", ")}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
