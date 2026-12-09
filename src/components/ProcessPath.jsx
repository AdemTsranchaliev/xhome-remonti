import { Link } from "react-router-dom";
import { steps } from "../data";

export default function ProcessPath({ cta = false }) {
  return (
    <section className="path">
      <div className="wrap">
        <p className="eyebrow">Четири стъпки</p>
        <ol className="path-list">
          {steps.map((step) => (
            <li key={step.num}>
              <em>{step.num}</em>
              <h3>{step.title}</h3>
            </li>
          ))}
        </ol>
        {cta ? (
          <div className="process-cta">
            <Link className="btn btn-gold" to="/kontakti">
              Оглед
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
