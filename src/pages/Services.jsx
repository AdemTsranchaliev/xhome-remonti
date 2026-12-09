import { useEffect } from "react";
import { Link } from "react-router-dom";
import { services } from "../data";

export default function Services() {
  useEffect(() => {
    document.title = "Услуги — X HOME";
  }, []);

  return (
    <>
      <header className="page-hero">
        <div className="wrap">
          <p className="eyebrow">Услуги</p>
          <h1>Цялостни и частични ремонти</h1>
          <p className="lede">
            Апартаменти, къщи, офиси и търговски помещения. Един екип поема плана, майсторите и
            детайла – вие получавате пространство, готово за живеене.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="wrap service-list">
          {services.map((service, index) => (
            <article id={service.id} key={service.id} className={index % 2 ? "flip" : ""}>
              <div className="service-photo">
                <img src={service.image} alt="" />
                <span>{service.num}</span>
              </div>
              <div className="service-copy">
                <p className="eyebrow">{service.kicker}</p>
                <h2>{service.title}</h2>
                {service.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
        <div className="wrap service-end">
          <p>Имате проект от дизайнер или само идея? Започваме с разговор и оглед.</p>
          <Link className="btn btn-gold" to="/kontakti">
            Запитване и оглед
          </Link>
        </div>
      </section>
    </>
  );
}
