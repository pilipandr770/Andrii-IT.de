import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import "./ProjectCard.css";

export default function ProjectCard({ project, index }) {
  return (
    <Reveal as="a" href={project.url} target="_blank" rel="noopener noreferrer" className="project-card card" delay={index * 0.08}>
      <div className="project-card-top">
        <span className="pill">{project.tag}</span>
        <ArrowUpRight size={18} className="project-arrow" />
      </div>
      <h3 className="project-name">{project.name}</h3>
      <p className="project-desc">{project.description}</p>
      <span className="project-live">
        <span className="project-live-dot" aria-hidden="true" /> live im Betrieb
      </span>
    </Reveal>
  );
}
