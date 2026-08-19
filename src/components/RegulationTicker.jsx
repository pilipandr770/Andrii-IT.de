import { regulations } from "../data/content";
import "./RegulationTicker.css";

export default function RegulationTicker() {
  // Duplicate the list once so the CSS marquee can loop seamlessly.
  const loop = [...regulations, ...regulations];

  return (
    <div className="reg-ticker">
      <div className="reg-ticker-head">
        <span className="eyebrow-mono">Aktuell im Fokus</span>
        <span className="reg-ticker-dot" aria-hidden="true" />
      </div>

      <div className="reg-ticker-mask">
        <ul className="reg-ticker-track" aria-hidden="true">
          {loop.map((reg, i) => (
            <li className="reg-row" key={i}>
              <span className="reg-code">{reg.code}</span>
              <span className="reg-name">{reg.name}</span>
              <span className="reg-status">{reg.status}</span>
            </li>
          ))}
        </ul>
      </div>

      <ul className="visually-hidden">
        {regulations.map((reg) => (
          <li key={reg.code}>
            {reg.code} — {reg.name}: {reg.status}
          </li>
        ))}
      </ul>

      <p className="reg-ticker-caption">
        Neues Gesetz, kaum Lösungen am Markt — genau dort setzt Andrii-IT an.
      </p>
    </div>
  );
}
