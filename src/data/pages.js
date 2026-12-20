/* Title and description per page. Used in the browser (Layout) and at build
   time (vite.config.js), which writes one HTML file per page. */
const SITE = "Andrii-IT";

export const home = {
  title: "Andrii-IT — Compliance-first Software & KI-Entwicklung",
  description:
    "Andrii-IT — IT-Security-Consulting und KI-Entwicklung in Frankfurt am Main. Fokus auf neue Regularien: NIS2, DSGVO, EU AI Act, MiCA.",
};

export const pages = {
  "/leistungen": {
    title: `Leistungen — ${SITE}`,
    description:
      "KI-Entwicklung, Web- und Plattformentwicklung, Compliance-Software und Automatisierung aus Frankfurt am Main.",
  },
  "/ueber-mich": {
    title: `Über mich — ${SITE}`,
    description: "Andrii Pylypchuk, IT-Security-Consultant und Full-Stack-Entwickler in Frankfurt am Main.",
  },
  "/kontakt": {
    title: `Kontakt — ${SITE}`,
    description: "Projekt besprechen: Kontakt zu Andrii Pylypchuk, Andrii-IT, Frankfurt am Main.",
  },
  "/impressum": { title: `Impressum — ${SITE}`, description: "Impressum von Andrii-IT, Andrii Pylypchuk." },
  "/datenschutz": { title: `Datenschutzerklärung — ${SITE}`, description: "Datenschutzerklärung von Andrii-IT." },
  "/agb": { title: `AGB — ${SITE}`, description: "Allgemeine Geschäftsbedingungen von Andrii-IT." },
};

export const notFound = { title: `Seite nicht gefunden — ${SITE}`, description: home.description };
