import Reveal from "../components/Reveal";
import { brand, contact } from "../data/content";
import "./Legal.css";

export default function AGB() {
  return (
    <section className="tight legal-page">
      <div className="container legal-container">
        <Reveal as="div" className="section-head">
          <p className="kicker">Rechtliches</p>
          <h1>Allgemeine Geschäftsbedingungen</h1>
          <p>Stand: {new Date().getFullYear()} — gültig für alle Verträge mit {brand.founder} ({brand.name})</p>
        </Reveal>

        <Reveal as="div" delay={0.05} className="legal-block">
          <h2>§ 1 Geltungsbereich</h2>
          <p>
            Diese Allgemeinen Geschäftsbedingungen (AGB) gelten für alle
            Verträge über IT-Beratung, Softwareentwicklung,
            KI-Lösungen und verwandte Leistungen zwischen{" "}
            {brand.founder} ({contact.addressLines.join(", ")}, im
            Folgenden „Auftragnehmer") und seinen Auftraggebern, gleich
            ob Unternehmer (B2B) oder Verbraucher (B2C) im Sinne des
            § 13 BGB.
          </p>
          <p>
            Abweichende, entgegenstehende oder ergänzende
            Geschäftsbedingungen des Auftraggebers werden nur dann
            Vertragsbestandteil, wenn der Auftragnehmer ihrer Geltung
            ausdrücklich schriftlich zugestimmt hat.
          </p>
        </Reveal>

        <Reveal as="div" delay={0.07} className="legal-block">
          <h2>§ 2 Vertragsschluss</h2>
          <p>
            Angebote des Auftragnehmers sind freibleibend und
            unverbindlich. Ein Vertrag kommt zustande, wenn der
            Auftraggeber ein Angebot schriftlich (auch per E-Mail)
            annimmt oder der Auftragnehmer eine Auftragsbestätigung
            versendet.
          </p>
          <p>
            Leistungsumfang, Termine und Vergütung ergeben sich aus
            dem jeweiligen Angebot bzw. der Auftragsbestätigung. Mündliche
            Nebenabreden bestehen nicht.
          </p>
        </Reveal>

        <Reveal as="div" delay={0.09} className="legal-block">
          <h2>§ 3 Leistungen und Leistungsänderungen</h2>
          <p>
            Gegenstand der Verträge sind je nach Vereinbarung: Beratung
            zu IT-Sicherheit und regulatorischer Compliance (NIS2,
            DSGVO, AI Act u. a.), Konzeption und Entwicklung von
            Software, Web-Plattformen und KI-Lösungen sowie
            Wartung/Weiterentwicklung bestehender Systeme.
          </p>
          <p>
            Ändert sich der Leistungsumfang während der Projektlaufzeit
            auf Wunsch des Auftraggebers (Change Request), werden
            Mehraufwand und Terminverschiebungen vor Ausführung in
            Textform vereinbart und nach dem in § 5 genannten
            Stundensatz vergütet, sofern nichts anderes vereinbart
            wird.
          </p>
        </Reveal>

        <Reveal as="div" delay={0.11} className="legal-block">
          <h2>§ 4 Mitwirkungspflichten des Auftraggebers</h2>
          <p>
            Der Auftraggeber stellt die für die Leistungserbringung
            erforderlichen Informationen, Zugänge, Materialien und
            Ansprechpartner rechtzeitig zur Verfügung. Verzögerungen,
            die durch verspätete oder unvollständige Mitwirkung des
            Auftraggebers entstehen, verschieben vereinbarte Termine
            entsprechend und begründen keinen Verzug des
            Auftragnehmers.
          </p>
        </Reveal>

        <Reveal as="div" delay={0.13} className="legal-block">
          <h2>§ 5 Vergütung und Zahlungsbedingungen</h2>
          <p>
            Sofern im Angebot nicht abweichend vereinbart, gilt: Bei
            Projekten mit Festpreis- oder Aufwandsschätzung ist eine
            Anzahlung in Höhe von 50 % des veranschlagten
            Gesamthonorars bei Auftragserteilung fällig; die restlichen
            50 % nach Fertigstellung bzw. Abnahme der Leistung.
          </p>
          <p>
            Zusätzliche, nicht vom ursprünglichen Angebot umfasste
            Leistungen sowie Leistungen ohne Festpreisvereinbarung
            werden nach Aufwand auf Stundenbasis abgerechnet; der
            geltende Stundensatz wird dem Auftraggeber vor Beginn der
            jeweiligen Arbeiten mitgeteilt.
          </p>
          <p>
            Rechnungen sind, soweit nicht anders vereinbart, innerhalb
            von 14 Tagen ab Rechnungsdatum ohne Abzug zur Zahlung fällig
            (netto). Bei Zahlungsverzug gelten die gesetzlichen
            Regelungen (§§ 286 ff. BGB), einschließlich
            Verzugszinsen und ggf. Verzugspauschale nach § 288 Abs. 5
            BGB.
          </p>
          <p>
            Der Auftragnehmer ist Kleinunternehmer im Sinne des § 19
            UStG. Auf den genannten Preisen wird daher keine
            Umsatzsteuer ausgewiesen und keine Umsatzsteuer erhoben.
          </p>
        </Reveal>

        <Reveal as="div" delay={0.15} className="legal-block">
          <h2>§ 6 Nutzungsrechte an Arbeitsergebnissen</h2>
          <p>
            Der Auftragnehmer räumt dem Auftraggeber mit vollständiger
            Bezahlung der vereinbarten Vergütung die für den
            vertraglich vorgesehenen Zweck erforderlichen,
            einfachen bis einschließlich (je nach Vereinbarung im
            Angebot) ausschließlichen, räumlich und zeitlich
            unbeschränkten Nutzungsrechte am jeweiligen Arbeitsergebnis
            (Quellcode, Konzepte, Dokumentation) ein.
          </p>
          <p>
            Bereits vor dem Projekt bestehende Bibliotheken, Frameworks
            und Werkzeuge des Auftragnehmers (einschließlich Open-Source-
            Komponenten mit eigenen Lizenzbedingungen) bleiben hiervon
            unberührt und werden dem Auftraggeber im Rahmen der
            jeweiligen Lizenzbedingungen zur Nutzung überlassen. Bis zur
            vollständigen Zahlung stehen alle Arbeitsergebnisse unter
            Eigentumsvorbehalt des Auftragnehmers.
          </p>
        </Reveal>

        <Reveal as="div" delay={0.17} className="legal-block">
          <h2>§ 7 Gewährleistung</h2>
          <p>
            Es gelten die gesetzlichen Gewährleistungsrechte. Bei
            Verträgen mit Unternehmern beträgt die
            Gewährleistungsfrist für Werkleistungen 12 Monate ab
            Abnahme, soweit gesetzlich zulässig; bei Verbrauchern
            gelten die gesetzlichen Fristen unverändert. Offensichtliche
            Mängel sind unverzüglich, spätestens innerhalb von zwei
            Wochen nach Ablieferung bzw. Erkennbarkeit, in Textform
            anzuzeigen.
          </p>
        </Reveal>

        <Reveal as="div" delay={0.19} className="legal-block">
          <h2>§ 8 Haftung</h2>
          <p>
            Der Auftragnehmer haftet unbeschränkt für Vorsatz und grobe
            Fahrlässigkeit sowie nach den Vorschriften des
            Produkthaftungsgesetzes und bei Verletzung von Leben,
            Körper oder Gesundheit.
          </p>
          <p>
            Bei leicht fahrlässiger Verletzung wesentlicher
            Vertragspflichten (Kardinalpflichten), deren Erfüllung die
            ordnungsgemäße Durchführung des Vertrags überhaupt erst
            ermöglicht und auf deren Einhaltung der Auftraggeber
            regelmäßig vertrauen darf, ist die Haftung auf den bei
            Vertragsschluss vorhersehbaren, vertragstypischen Schaden
            begrenzt. Im Übrigen ist die Haftung für leichte
            Fahrlässigkeit ausgeschlossen. Eine Haftung für mittelbare
            Schäden und entgangenen Gewinn ist, soweit gesetzlich
            zulässig, ausgeschlossen.
          </p>
        </Reveal>

        <Reveal as="div" delay={0.21} className="legal-block">
          <h2>§ 9 Vertraulichkeit</h2>
          <p>
            Beide Parteien verpflichten sich, alle im Rahmen der
            Zusammenarbeit bekannt gewordenen vertraulichen
            Informationen, Geschäfts- und Betriebsgeheimnisse zeitlich
            unbegrenzt vertraulich zu behandeln und nur für Zwecke der
            Vertragsdurchführung zu verwenden.
          </p>
        </Reveal>

        <Reveal as="div" delay={0.23} className="legal-block">
          <h2>§ 10 Laufzeit und Kündigung</h2>
          <p>
            Einzelprojekte enden mit vollständiger Erbringung der
            vereinbarten Leistung. Wartungs-, Pflege- oder
            Betreuungsverträge mit fortlaufender Vergütung können,
            sofern im Angebot nicht anders vereinbart, von beiden
            Seiten mit einer Frist von 30 Tagen zum Monatsende
            gekündigt werden. Das Recht zur außerordentlichen Kündigung
            aus wichtigem Grund bleibt unberührt.
          </p>
        </Reveal>

        <Reveal as="div" delay={0.25} className="legal-block">
          <h2>§ 11 Widerrufsrecht für Verbraucher</h2>
          <p>
            Schließen Sie den Vertrag als Verbraucher (§ 13 BGB) und
            nicht im Rahmen Ihrer gewerblichen oder selbständigen
            beruflichen Tätigkeit, steht Ihnen das folgende gesetzliche
            Widerrufsrecht zu:
          </p>
          <h3>Widerrufsrecht</h3>
          <p>
            Sie haben das Recht, binnen vierzehn Tagen ohne Angabe von
            Gründen diesen Vertrag zu widerrufen. Die Widerrufsfrist
            beträgt vierzehn Tage ab dem Tag des Vertragsschlusses.
          </p>
          <p>
            Um Ihr Widerrufsrecht auszuüben, müssen Sie uns —{" "}
            {brand.founder}, {contact.addressLines.join(", ")}, E-Mail:{" "}
            {contact.email}, Telefon: {contact.phone} — mittels einer
            eindeutigen Erklärung (z. B. ein mit der Post versandter
            Brief oder eine E-Mail) über Ihren Entschluss, diesen
            Vertrag zu widerrufen, informieren. Sie können dafür das
            unten stehende Muster-Widerrufsformular verwenden, was
            jedoch nicht vorgeschrieben ist.
          </p>
          <p>
            Zur Wahrung der Widerrufsfrist reicht es aus, dass Sie die
            Mitteilung über die Ausübung des Widerrufsrechts vor Ablauf
            der Widerrufsfrist absenden.
          </p>
          <h3>Folgen des Widerrufs</h3>
          <p>
            Haben Sie verlangt, dass die Dienstleistungen während der
            Widerrufsfrist beginnen sollen, so haben Sie uns einen
            angemessenen Betrag zu zahlen, der dem Anteil der bis zu
            dem Zeitpunkt, zu dem Sie uns von der Ausübung des
            Widerrufsrechts hinsichtlich dieses Vertrags unterrichten,
            bereits erbrachten Dienstleistungen im Vergleich zum
            Gesamtumfang der im Vertrag vorgesehenen Dienstleistungen
            entspricht.
          </p>
          <p>
            Ihr Widerrufsrecht erlischt vorzeitig, wenn wir die
            Dienstleistung vollständig erbracht haben und mit der
            Ausführung der Dienstleistung erst begonnen haben, nachdem
            Sie dazu Ihre ausdrückliche Zustimmung gegeben und
            gleichzeitig Ihre Kenntnis davon bestätigt haben, dass Sie
            Ihr Widerrufsrecht bei vollständiger Vertragserfüllung
            durch uns verlieren.
          </p>
          <h3>Muster-Widerrufsformular</h3>
          <p>
            (Wenn Sie den Vertrag widerrufen wollen, füllen Sie bitte
            dieses Formular aus und senden Sie es zurück.)
          </p>
          <p>
            An {brand.founder}, {contact.addressLines.join(", ")}, E-Mail:{" "}
            {contact.email}:
          </p>
          <p>
            Hiermit widerrufe(n) ich/wir (*) den von mir/uns (*)
            abgeschlossenen Vertrag über die Erbringung der folgenden
            Dienstleistung (*):
            <br />
            Bestellt am (*) / erhalten am (*):
            <br />
            Name des/der Verbraucher(s):
            <br />
            Anschrift des/der Verbraucher(s):
            <br />
            Unterschrift des/der Verbraucher(s) (nur bei Mitteilung auf
            Papier):
            <br />
            Datum:
          </p>
          <p>(*) Unzutreffendes streichen.</p>
        </Reveal>

        <Reveal as="div" delay={0.27} className="legal-block">
          <h2>§ 12 Schlussbestimmungen</h2>
          <p>
            Es gilt das Recht der Bundesrepublik Deutschland unter
            Ausschluss des UN-Kaufrechts. Zwingende
            verbraucherschützende Bestimmungen des Staates, in dem ein
            Verbraucher seinen gewöhnlichen Aufenthalt hat, bleiben
            hiervon unberührt.
          </p>
          <p>
            Ist der Auftraggeber Kaufmann, juristische Person des
            öffentlichen Rechts oder öffentlich-rechtliches
            Sondervermögen, ist Frankfurt am Main ausschließlicher
            Gerichtsstand für alle Streitigkeiten aus oder im
            Zusammenhang mit diesem Vertrag.
          </p>
          <p>
            Sollten einzelne Bestimmungen dieser AGB unwirksam sein
            oder werden, bleibt die Wirksamkeit der übrigen
            Bestimmungen hiervon unberührt.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
