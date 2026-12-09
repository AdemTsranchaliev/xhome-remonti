import { useEffect } from "react";
import { Link } from "react-router-dom";
import FaqList from "../components/FaqList";
import ProcessPath from "../components/ProcessPath";
import { media, owner, phone, phoneDisplay, projects, reviews, services } from "../data";

const ticker = ["Пловдив", "Пазарджик", "Пещера", "Панагюрище", "До ключ"];
const showcase = [
  { id: "celosten", label: "Цялостен ремонт", num: "01", frame: "reel-card reel-main" },
  { id: "banya", label: "Баня", num: "02", frame: "reel-card reel-bath" },
  { id: "dnevna", label: "Дневна", num: "03", frame: "reel-card reel-room" },
];

export default function Home() {
  useEffect(() => {
    document.title = "X HOME — Вътрешни ремонти до ключ";
  }, []);

  return (
    <>
      <section className="stage">
        <img className="stage-bg" src={media("hero.jpg")} alt="" fetchPriority="high" />
        <div className="stage-shade" />
        <p className="stage-rail">Качество · Срок · Гаранция</p>
        <div className="wrap stage-layout">
          <div className="stage-copy">
            <p className="stage-kicker">X HOME · Пловдив</p>
            <h1>
              Вътрешни
              <br />
              ремонти
              <em>до ключ</em>
            </h1>
            <div className="stage-foot">
              <p>Дом и офис. От идеята до последния детайл.</p>
              <div className="hero-actions">
                <Link className="btn btn-gold" to="/kontakti">
                  Оглед
                </Link>
                <a className="btn btn-ghost" href={`tel:${phone}`}>
                  {phoneDisplay}
                </a>
              </div>
            </div>
          </div>
          <figure className="stage-card">
            <img src={media("p7.png")} alt="Апартамент в Пловдив" loading="lazy" decoding="async" />
            <figcaption>Пловдив</figcaption>
          </figure>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...ticker, ...ticker, ...ticker, ...ticker].map((item, index) => (
            <span key={`${item}-${index}`}>{item}</span>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Услуги</p>
            <h2>Избрано</h2>
            <Link className="text-link" to="/uslugi">
              Всички
            </Link>
          </div>
          <div className="tiles">
            {services.slice(0, 5).map((service) => (
              <Link key={service.id} to={`/uslugi#${service.id}`} className="tile">
                <img src={service.image} alt="" loading="lazy" decoding="async" />
                <span>
                  <small>{service.num}</small>
                  {service.title}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="objects">
        <div className="wrap objects-top">
          <div>
            <p className="eyebrow">Галерия</p>
            <h2>
              Обекти<em>.</em>
            </h2>
          </div>
          <Link className="text-link" to="/proekti">
            Всички
          </Link>
        </div>
        <div className="wrap reel">
          {showcase.map((item) => {
            const project = projects.find((entry) => entry.id === item.id);
            return (
              <Link key={project.id} to="/proekti" className={item.frame}>
                <span className="reel-media">
                  <img src={project.image} alt={project.title} loading="lazy" decoding="async" />
                </span>
                <span className="reel-num">{item.num}</span>
                <span className="reel-caption">
                  <em>{project.place}</em>
                  <small>{item.label}</small>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <ProcessPath />

      <section className="owner">
        <div className="wrap owner-bar">
          <div>
            <p className="eyebrow">Собственик</p>
            <h2>{owner}</h2>
          </div>
          <p>Един отговорник за целия обект.</p>
          <ul className="owner-points">
            <li>Качество</li>
            <li>Срок</li>
            <li>Гаранция</li>
          </ul>
          <a className="owner-phone" href={`tel:${phone}`}>
            {phoneDisplay}
          </a>
        </div>
      </section>

      <section className="compact">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Клиенти</p>
            <h2>Мнения</h2>
          </div>
          <div className="reviews">
            {reviews.map((review, index) => (
              <figure key={review.name} className="review">
                <span className="review-no">{String(index + 1).padStart(2, "0")}</span>
                <blockquote>{review.quote}</blockquote>
                <figcaption>
                  <strong>{review.name}</strong>
                  <span>{review.meta}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="compact">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">FAQ</p>
            <h2>Въпроси</h2>
          </div>
          <FaqList />
        </div>
      </section>

      <section className="close">
        <div className="wrap close-grid">
          <h2>
            Оглед<em>.</em>
          </h2>
          <div>
            <a className="close-phone" href={`tel:${phone}`}>
              {phoneDisplay}
            </a>
            <Link className="btn btn-dark" to="/kontakti">
              Запитване
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
