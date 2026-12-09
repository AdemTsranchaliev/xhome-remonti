import { useEffect } from "react";
import ProcessPath from "../components/ProcessPath";
import { areas, email, media, owner, phone, phoneDisplay, promises } from "../data";

export default function About() {
  useEffect(() => {
    document.title = "За нас — X HOME";
  }, []);

  return (
    <>
      <header className="founder">
        <div className="wrap founder-grid">
          <div className="founder-copy">
            <p className="eyebrow">Собственик</p>
            <h1>
              Сердар
              <em>Бойков</em>
            </h1>
            <p className="founder-lead">
              Един отговорник за целия обект — от огледа до предаването.
            </p>
            <ul className="founder-points">
              <li>
                <span>01</span>Качество
              </li>
              <li>
                <span>02</span>Срок
              </li>
              <li>
                <span>03</span>Гаранция
              </li>
            </ul>
            <div className="founder-contact">
              <a className="founder-phone" href={`tel:${phone}`}>
                {phoneDisplay}
              </a>
              <a className="founder-mail" href={`mailto:${email}`}>
                {email}
              </a>
            </div>
          </div>
          <figure className="founder-photo">
            <img src={media("serdar.jpg?v=3")} alt={`${owner} на обект`} />
          </figure>
        </div>
      </header>

      <section className="section founder-story">
        <div className="wrap founder-values">
          {promises.map((item, index) => (
            <article key={item.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="region">
        <div className="wrap">
          <p className="eyebrow">Къде работим</p>
          <ol className="region-track">
            {areas
              .filter((area) => area !== "региона")
              .map((area) => (
                <li key={area}>{area}</li>
              ))}
          </ol>
          <p className="region-note">и региона около тях</p>
        </div>
      </section>

      <ProcessPath cta />
    </>
  );
}
