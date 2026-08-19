import Reveal from "./Reveal";
import "./ServiceCard.css";

export default function ServiceCard({ service, index, expanded = false }) {
  return (
    <Reveal as="article" className="service-card card" delay={index * 0.06}>
      <div className="service-card-head">
        <span className="service-id">§ {service.id}</span>
        <h3>{service.title}</h3>
      </div>
      <p className="service-summary">{service.summary}</p>
      {expanded && (
        <ul className="service-points">
          {service.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
    </Reveal>
  );
}
