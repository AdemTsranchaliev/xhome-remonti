import { useEffect } from "react";
import { Link } from "react-router-dom";
import { areas, owner, steps } from "../data";

export default function About() {
  useEffect(() => {
    document.title = "За нас — X HOME";
  }, []);

  return (
    <>
      <header className="page-hero">
        <div className="wrap about-hero">
          <div>
            <p className="eyebrow">За X HOME</p>
            <h1>Стойност, която остава.</h1>
            <p className="lede">
              Стремим се не просто към резултат, а към стойност, която остава. При нас няма бързи
              компромиси, а добре обмислени решения с устойчивост във времето.
            </p>
          </div>
          <img src="/images/house.jpg" alt="Фасада на къща след ремонт" />
        </div>
      </header>

      <section className="section">
        <div className="wrap about-split">
          <div>
            <p className="eyebrow">{owner}</p>
            <h2>Собственикът, с когото говорите, е и човекът, който държи обекта.</h2>
          </div>
          <div className="value-copy">
            <p>
              Работим с желание и мотивация – не просто да свършим работа, а да създадем пространство,
              в което бихме искали да живеем или инвестираме самите ние.
            </p>
            <p>
              Подбираме качествени материали, работим с доверени партньори и обръщаме внимание на
              малките неща. Пазим и умножаваме вашата инвестиция.
            </p>
            <p>
              Ако вече имате интериорен дизайнер, изпълняваме проекта му прецизно. Ако нямате –
              свързваме ви с хора, с които работим отдавна.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="wrap">
          <p className="eyebrow">Къде работим</p>
          <ul className="areas">
            {areas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="process">
        <div className="wrap">
          <div className="section-head light">
            <p className="eyebrow">Как работим</p>
            <div>
              <h2>План, после майстори.</h2>
            </div>
          </div>
          <ol className="steps">
            {steps.map((step) => (
              <li key={step.num}>
                <span>{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="process-cta">
            <Link className="btn btn-gold" to="/kontakti">
              Запитване и оглед
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
