import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { services } from "../data";

const shortTitle = {
  celosten: "Ремонт",
  banya: "Баня",
  steni: "Стени",
  dograma: "Дограма",
  pod: "Настилки",
  tavan: "Тавани",
  kuhnya: "Кухни",
  instalacii: "Инсталации",
  dizain: "Дизайн",
};

export default function Services() {
  const [active, setActive] = useState(services[0].id);

  useEffect(() => {
    document.title = "Услуги — X HOME";
  }, []);

  useEffect(() => {
    const nodes = services.map((service) => document.getElementById(service.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActive(visible.target.id);
      },
      { rootMargin: "-28% 0px -55% 0px", threshold: [0.15, 0.4, 0.7] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const link = document.querySelector(`.service-rail a[data-id="${active}"]`);
    const track = link?.parentElement;
    if (!link || !track) return;
    const left = link.offsetLeft - (track.clientWidth - link.clientWidth) / 2;
    track.scrollTo({ left, behavior: "smooth" });
  }, [active]);

  return (
    <>
      <header className="page-hero services-hero">
        <div className="wrap services-intro">
          <div>
            <p className="eyebrow">Услуги · 09</p>
            <h1>До ключ.</h1>
          </div>
          <p>
            Един екип за целия ремонт — от къртенето до последния детайл, без отделни майстори и неясни
            уговорки.
          </p>
        </div>
      </header>

      <nav className="service-rail" aria-label="Услуги">
        <div className="wrap service-rail-track">
          {services.map((service) => (
            <a
              key={service.id}
              href={`#${service.id}`}
              data-id={service.id}
              className={active === service.id ? "is-active" : undefined}
            >
              <span>{service.num}</span>
              {shortTitle[service.id]}
            </a>
          ))}
        </div>
      </nav>

      <section className="services-stage">
        <div className="wrap service-stack">
          {services.map((service, index) => (
            <article
              id={service.id}
              key={service.id}
              className={index % 2 ? "service-sheet flip" : "service-sheet"}
            >
              <div className="service-visual">
                <img src={service.image} alt="" loading="lazy" decoding="async" />
                <span className="service-num">{service.num}</span>
              </div>
              <div className="service-panel">
                <p className="service-kicker">{service.kicker}</p>
                <h2>{service.title}</h2>
                {service.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <Link className="text-link" to="/kontakti">
                  Оглед
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="service-close">
        <div className="wrap service-close-grid">
          <div>
            <p className="eyebrow">Един екип</p>
            <h2>
              Целият ремонт.
              <em>Един отговорник.</em>
            </h2>
          </div>
          <Link className="btn btn-gold" to="/kontakti">
            Оглед
          </Link>
        </div>
      </section>
    </>
  );
}
