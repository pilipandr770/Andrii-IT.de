import Reveal from "../components/Reveal";
import { brand, contact } from "../data/content";
import "./Legal.css";

export default function Impressum() {
  return (
    <section className="tight legal-page">
      <div className="container legal-container">
        <Reveal as="div" className="section-head">
          <p className="kicker">Rechtliches</p>
          <h1>Impressum</h1>
          <p>Angaben gemäß § 5 TMG</p>
        </Reveal>

        <Reveal as="div" delay={0.05} className="legal-block">
          <h2>Angaben gemäß § 5 TMG</h2>
          <p>
            {brand.founder}
            <br />
            {contact.addressLines.join(", ")}
          </p>

          <h3>Vertreten durch</h3>
          <p>{brand.founder}</p>

          <h3>Kontakt</h3>
          <p>
            Telefon: {contact.phone}
            <br />
            E-Mail: {contact.email}
            <br />
            Website:{" "}
            <a href={`https://${contact.website}`} target="_blank" rel="noopener noreferrer">
              {contact.website}
            </a>
          </p>

          <h3>Registereintrag</h3>
          <p>
            Eingetragen im Handelsregister
            <br />
            Registergericht: Amtsgericht Frankfurt am Main
            <br />
            Registernummer: DE456902445
          </p>

          <h3>Umsatzsteuer-Identifikationsnummer</h3>
          <p>
            USt-IdNr.: DE456902445
            <br />
            gemäß § 27a Umsatzsteuergesetz
          </p>
        </Reveal>

        <Reveal as="div" delay={0.08} className="legal-block">
          <h2>Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV</h2>
          <p>
            {brand.founder}
            <br />
            {contact.addressLines.join(", ")}
          </p>
        </Reveal>

        <Reveal as="div" delay={0.1} className="legal-block">
          <h2>Streitschlichtung</h2>
          <p>
            Die Europäische Kommission stellt eine Plattform zur
            Online-Streitbeilegung (OS) bereit:{" "}
            <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer">
              https://ec.europa.eu/consumers/odr/
            </a>
          </p>
          <p>
            Wir sind nicht bereit oder verpflichtet, an
            Streitbeilegungsverfahren vor einer
            Verbraucherschlichtungsstelle teilzunehmen.
          </p>
        </Reveal>

        <Reveal as="div" delay={0.12} className="legal-block">
          <h2>Haftung für Inhalte</h2>
          <p>
            Als Diensteanbieter sind wir gemäß § 7 Abs. 1 TMG für eigene
            Inhalte auf diesen Seiten nach den allgemeinen Gesetzen
            verantwortlich. Nach §§ 8 bis 10 TMG sind wir als
            Diensteanbieter jedoch nicht verpflichtet, übermittelte oder
            gespeicherte fremde Informationen zu überwachen oder nach
            Umständen zu forschen, die auf eine rechtswidrige Tätigkeit
            hinweisen.
          </p>
          <p>
            Verpflichtungen zur Entfernung oder Sperrung der Nutzung von
            Informationen nach den allgemeinen Gesetzen bleiben hiervon
            unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem
            Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung
            möglich. Bei Bekanntwerden entsprechender
            Rechtsverletzungen werden wir diese Inhalte umgehend
            entfernen.
          </p>
        </Reveal>

        <Reveal as="div" delay={0.14} className="legal-block">
          <h2>Haftung für Links</h2>
          <p>
            Unser Angebot enthält Links zu externen Websites Dritter, auf
            deren Inhalte wir keinen Einfluss haben. Deshalb können wir
            für diese fremden Inhalte auch keine Gewähr übernehmen. Für
            die Inhalte der verlinkten Seiten ist stets der jeweilige
            Anbieter oder Betreiber der Seiten verantwortlich. Die
            verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf
            mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte
            waren zum Zeitpunkt der Verlinkung nicht erkennbar.
          </p>
          <p>
            Eine permanente inhaltliche Kontrolle der verlinkten Seiten
            ist jedoch ohne konkrete Anhaltspunkte einer
            Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von
            Rechtsverletzungen werden wir derartige Links umgehend
            entfernen.
          </p>
        </Reveal>

        <Reveal as="div" delay={0.16} className="legal-block">
          <h2>Urheberrecht</h2>
          <p>
            Die durch die Seitenbetreiber erstellten Inhalte und Werke
            auf diesen Seiten unterliegen dem deutschen Urheberrecht.
            Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art
            der Verwertung außerhalb der Grenzen des Urheberrechtes
            bedürfen der schriftlichen Zustimmung des jeweiligen Autors
            bzw. Erstellers. Downloads und Kopien dieser Seite sind nur
            für den privaten, nicht kommerziellen Gebrauch gestattet.
          </p>
          <p>
            Soweit die Inhalte auf dieser Seite nicht vom Betreiber
            erstellt wurden, werden die Urheberrechte Dritter beachtet.
            Insbesondere werden Inhalte Dritter als solche
            gekennzeichnet. Sollten Sie trotzdem auf eine
            Urheberrechtsverletzung aufmerksam werden, bitten wir um
            einen entsprechenden Hinweis. Bei Bekanntwerden von
            Rechtsverletzungen werden wir derartige Inhalte umgehend
            entfernen.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
