import { useEffect } from "react";
import { Link } from "react-router-dom";
import FaqList from "../components/FaqList";
import { owner, phone, phoneDisplay, promises, projects, reviews, services, steps } from "../data";

const ticker = [
  "Пловдив",
  "Пазарджик",
  "Пещера",
  "Панагюрище",
  "Ремонт до ключ",
  "Апартаменти",
  "Къщи",
  "Офиси",
  "Бани",
  "Кухни",
];

export default function Home() {
  useEffect(() => {
    document.title = "X HOME — Вътрешни ремонти до ключ";
  }, []);

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Пловдив · Пазарджик · регион</p>
            <h1>
              Вътрешни ремонти
              <em> до ключ</em>
            </h1>
            <p className="lede">
              Цялостен ремонт на вашия дом или офис – от първата идея до последния детайл,
              в гр. Пловдив, Пазарджик и региона.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-gold" to="/kontakti">
                Запитване и оглед
              </Link>
              <a className="btn btn-line" href={`tel:${phone}`}>
                {phoneDisplay}
              </a>
            </div>
            <div className="promises">
              {promises.map((item) => (
                <article key={item.title}>
                  <h2>{item.title}</h2>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="hero-visual">
            <img src="/images/hero.jpg" alt="Светла дневна след цялостен интериорен ремонт" />
            <blockquote className="quote-card">
              <p>
                „Домът ни беше изпълнен с прецизност, отлична комуникация и спазване на сроковете.“
              </p>
              <footer>Георги Апостолов · апартамент в Пловдив</footer>
            </blockquote>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...ticker, ...ticker].map((item, index) => (
            <span key={`${item}-${index}`}>{item}</span>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="wrap value-grid">
          <div>
            <p className="eyebrow">01 — Подход</p>
            <h2>
              Даваме допълнителна стойност на вашия дом
              <span> …която се отплаща във времето.</span>
            </h2>
          </div>
          <div className="value-copy">
            <p className="value-kicker">Вътрешният ремонт е дългосрочна инвестиция.</p>
            <p>
              При всеки проект следваме ясен план, защото добрият резултат не е случайност – той е
              плод на планиране, отдаденост и опит.
            </p>
            <p>
              Работим с желание и мотивация – не просто да свършим работа, а да създадем пространство,
              в което бихме искали да живеем или инвестираме самите ние.
            </p>
            <p>
              Подбираме качествени материали, работим с доверени партньори и обръщаме внимание на
              малките неща, защото именно те правят голямата разлика.
            </p>
            <p className="signature">
              {owner}
              <small>собственик</small>
            </p>
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">02 — Услуги</p>
            <div>
              <h2>От къртене до последния детайл</h2>
              <p>
                Цялостни и частични ремонти на апартаменти, къщи, офиси и търговски помещения.
              </p>
            </div>
            <Link className="text-link" to="/uslugi">
              Всички услуги
            </Link>
          </div>
          <div className="service-bento">
            {services.slice(0, 5).map((service, index) => (
              <Link
                key={service.id}
                to={`/uslugi#${service.id}`}
                className={index === 0 ? "bento-card feature" : "bento-card"}
                style={index === 0 ? { backgroundImage: `url(${service.image})` } : undefined}
              >
                <span>{service.num}</span>
                <div>
                  <h3>{service.title}</h3>
                  <p>{service.kicker}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">03 — Обекти</p>
            <div>
              <h2>Наши проекти</h2>
              <p>Реални ремонти в Пловдив, Пещера и Панагюрище.</p>
            </div>
            <Link className="text-link" to="/proekti">
              Цялата галерия
            </Link>
          </div>
          <div className="project-mosaic">
            {projects.slice(0, 5).map((project) => (
              <Link key={project.id} to="/proekti" className="mosaic-card">
                <img src={project.image} alt={project.title} />
                <div>
                  <strong>{project.title}</strong>
                  <span>{project.place}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="process">
        <div className="wrap">
          <div className="section-head light">
            <p className="eyebrow">04 — Процес</p>
            <div>
              <h2>Четири стъпки до ключ</h2>
              <p>За нас водещи са доверието и комфортът на вашия дом.</p>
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
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">05 — Клиенти</p>
            <div>
              <h2>Какво казват след ремонта</h2>
            </div>
          </div>
          <div className="reviews">
            {reviews.map((review) => (
              <figure key={review.name} className={review.lead ? "review lead" : "review"}>
                <blockquote>„{review.quote}“</blockquote>
                <figcaption>
                  <strong>{review.name}</strong>
                  <span>{review.meta}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="wrap faq-layout">
          <div>
            <p className="eyebrow">06 — Въпроси</p>
            <h2>Преди да започнем</h2>
            <p className="lede">
              Кратки отговори за офертата, сроковете, гаранцията и това дали трябва да напуснете
              жилището.
            </p>
            <Link className="btn btn-dark" to="/kontakti">
              Нека обсъдим вашия обект
            </Link>
          </div>
          <FaqList />
        </div>
      </section>

      <section className="cta">
        <div className="wrap cta-inner">
          <div>
            <p className="eyebrow dark">Оглед без ангажимент</p>
            <h2>Нека обсъдим вашия обект.</h2>
            <p>За нас водещи са доверието и комфортът на вашия дом.</p>
          </div>
          <div className="cta-actions">
            <Link className="btn btn-dark" to="/kontakti">
              Запитване и оглед
            </Link>
            <a className="cta-phone" href={`tel:${phone}`}>
              {phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
