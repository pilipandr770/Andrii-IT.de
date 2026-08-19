import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "../components/Reveal";
import "./NotFound.css";

export default function NotFound() {
  return (
    <section className="notfound-section">
      <div className="container">
        <Reveal as="div" className="notfound-box">
          <span className="notfound-code">§ 404</span>
          <h1>Diese Seite ist nicht dokumentiert.</h1>
          <p>
            Für diese Adresse gibt es keinen Eintrag — anders als für
            NIS2, DSGVO und den AI Act.
          </p>
          <Link to="/" className="btn btn-primary">
            Zur Startseite <ArrowRight size={16} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
