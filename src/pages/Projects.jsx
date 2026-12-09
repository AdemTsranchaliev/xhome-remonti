import { useEffect, useState } from "react";
import { projectNames, projects } from "../data";

const filters = ["Всички", "Апартамент", "Къща", "Баня"];

export default function Projects() {
  const [filter, setFilter] = useState("Всички");
  const [active, setActive] = useState(null);

  useEffect(() => {
    document.title = "Проекти — X HOME";
  }, []);

  useEffect(() => {
    if (!active) return undefined;
    function onKey(event) {
      if (event.key === "Escape") setActive(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  const visible = projects.filter((project) => filter === "Всички" || project.kind === filter);

  return (
    <>
      <header className="page-hero">
        <div className="wrap">
          <p className="eyebrow">Галерия</p>
          <h1>Наши проекти</h1>
          <p className="lede">
            Завършени и в ход ремонти в Пловдив, Пещера и Панагюрище – апартаменти, къщи и бани.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="wrap">
          <div className="filters" role="tablist" aria-label="Филтър на проекти">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                className={filter === item ? "active" : ""}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="gallery">
            {visible.map((project) => (
              <button
                key={project.id}
                type="button"
                className="gallery-card"
                onClick={() => setActive(project)}
              >
                <img src={project.image} alt={project.title} />
                <div>
                  <strong>{project.title}</strong>
                  <span>
                    {project.place} · {project.summary}
                  </span>
                </div>
              </button>
            ))}
          </div>
          <div className="name-list">
            <p className="eyebrow">Обекти</p>
            <ul>
              {projectNames.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {active ? (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={active.title}>
          <button type="button" className="lightbox-backdrop" aria-label="Затвори" onClick={() => setActive(null)} />
          <figure>
            <img src={active.image} alt={active.title} />
            <figcaption>
              <strong>{active.title}</strong>
              <span>
                {active.place} · {active.summary}
              </span>
            </figcaption>
            <button type="button" className="lightbox-close" onClick={() => setActive(null)}>
              Затвори
            </button>
          </figure>
        </div>
      ) : null}
    </>
  );
}
