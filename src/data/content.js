export const brand = {
  name: "Andrii-IT",
  founder: "Andrii Pylypchuk",
  role: "IT-Security-Consultant & Full-Stack-Entwickler",
  city: "Frankfurt am Main",
};

export const contact = {
  email: "andrii.it.info@gmail.com",
  businessEmail: "info@andrii-it.de",
  phone: "+49 160 9503 0120",
  phoneHref: "+4916095030120",
  website: "andrii-it.de",
  addressLines: ["Bergmannweg 16", "65934 Frankfurt am Main", "Deutschland"],
  hours: "Mo–Fr, 9:00–18:00",
};

export const nav = [
  { label: "Start", to: "/" },
  { label: "Leistungen", to: "/leistungen" },
  { label: "Über mich", to: "/ueber-mich" },
  { label: "Projekte", to: "/#projekte" },
  { label: "Kontakt", to: "/kontakt" },
];

/* The regulations Andrii deliberately builds ahead of — the hero's
   signature "gazette ticker" reads directly from this list. */
export const regulations = [
  { code: "NIS2", name: "Netzwerk- und Informationssicherheit", status: "Umsetzungspflicht seit 2024" },
  { code: "DSGVO", name: "Datenschutz-Grundverordnung", status: "laufende Prüfpflicht" },
  { code: "AI Act", name: "EU-Verordnung über Künstliche Intelligenz", status: "stufenweise ab 2025–2027" },
  { code: "MiCA", name: "Markets in Crypto-Assets", status: "in Kraft seit Dez. 2024" },
  { code: "CRA", name: "Cyber Resilience Act", status: "Pflichten ab 2027" },
];

export const stats = [
  { value: "48 Std.", label: "Antwort auf die erste Anfrage & Grobeinschätzung" },
  { value: "3", label: "eigene Compliance- und KI-Plattformen im Live-Betrieb" },
  { value: "1:1", label: "direkter Draht zum Entwickler, keine Zwischenstationen" },
];

export const services = [
  {
    id: "1",
    title: "KI-Entwicklung",
    summary:
      "Individuelle KI-Lösungen für konkrete Geschäftsprozesse — von textbasierten Assistenten bis zu Modellen, die Dokumente und Anfragen automatisch einordnen.",
    points: [
      "Sprachmodell-Integration in bestehende Systeme",
      "Automatisierte Dokumenten- und Anfragenprüfung",
      "Angebundene Assistenten für Support & interne Prozesse",
    ],
  },
  {
    id: "2",
    title: "Web- & Plattformentwicklung",
    summary:
      "Full-Stack-Entwicklung von Weboberflächen und Backends — von der ersten Architektur-Entscheidung bis zum produktiven Betrieb.",
    points: [
      "Python/Flask- und React-Anwendungen",
      "Skalierbare Architektur mit Docker-Deployment",
      "Wartung, Monitoring und Weiterentwicklung nach dem Launch",
    ],
  },
  {
    id: "3",
    title: "Regulatorische Compliance-Software",
    summary:
      "Software, die neue Pflichten greifbar macht: Audit-Workflows, Gap-Analysen und Dokumentation für NIS2, DSGVO, AI Act und angrenzende Regelwerke.",
    points: [
      "Audit- und Fragebogen-Plattformen nach BSI-Kriterien",
      "Gap-Analysen mit strukturierter Nachweisführung",
      "Laufende Anpassung an neue Rechtslage",
    ],
  },
  {
    id: "4",
    title: "Automatisierung & Datenanalyse",
    summary:
      "Wiederkehrende Abläufe automatisieren und Daten so aufbereiten, dass sie tatsächlich eine Entscheidung tragen.",
    points: [
      "Workflow-Automatisierung für interne Prozesse",
      "Schnittstellen zwischen bestehenden Tools",
      "Auswertungen und Dashboards auf Ihrer Datenbasis",
    ],
  },
];

/* Real, currently live products — used as portfolio evidence instead
   of generic (and unverifiable) client testimonials. */
export const projects = [
  {
    name: "nis2.store",
    url: "https://nis2.store",
    tag: "NIS2 & DSGVO",
    description:
      "Audit-Plattform für Unternehmen, die unter die NIS2-Richtlinie fallen: strukturierte Selbstauskunft, Gap-Analyse und Dokumentation nach BSI-A5-Kriterien.",
  },
  {
    name: "whatsappbothelfer.de",
    url: "https://whatsappbothelfer.de",
    tag: "KI & Kundenkontakt",
    description:
      "WhatsApp-Bot-Service mit KI-Anbindung für Unternehmen, die Kundenanfragen automatisiert und dennoch persönlich beantworten wollen.",
  },
  {
    name: "vat-verifizierung.de",
    url: "https://vat-verifizierung.de",
    tag: "B2B-Compliance",
    description:
      "Prüfung und Verifizierung von USt-IdNr. für B2B-Geschäfte — schnelle, nachvollziehbare Compliance-Checks vor Vertragsabschluss.",
  },
];

export const approach = [
  {
    step: "§ 1",
    title: "Regulatorik zuerst",
    text: "Jedes Projekt beginnt mit einer genauen Prüfung: Welches Gesetz, welche Norm, welche Frist ist wirklich relevant? Erst danach fällt eine technische Entscheidung.",
  },
  {
    step: "§ 2",
    title: "Klarer Zuschnitt",
    text: "Ein realistischer Zeit- und Kostenrahmen, bevor eine Zeile Code geschrieben wird. Keine versteckten Positionen, keine Überraschungen zur Rechnung.",
  },
  {
    step: "§ 3",
    title: "Direkte Umsetzung",
    text: "Sie sprechen während des gesamten Projekts mit der Person, die auch entwickelt — nicht mit einem Projektmanagement-Layer dazwischen.",
  },
  {
    step: "§ 4",
    title: "Betrieb & Nachpflege",
    text: "Nach dem Launch ändert sich Rechtslage weiter. Bestehende Plattformen werden laufend an neue Anforderungen angepasst.",
  },
];

export const principles = [
  "Klare Kommunikation statt vager Versprechen",
  "Kleine, sichtbare Etappen statt Blackbox-Entwicklung",
  "Sicherheit und Wartbarkeit von Anfang an mitgedacht",
  "Bewusst auf neue Regularien ausgerichtet, bevor der Markt es ist",
];
