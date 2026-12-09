import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { projects } from "../data";

const filters = ["Всички", "Апартамент", "Къща", "Баня"];

function countFor(item) {
  if (item === "Всички") return projects.length;
  return projects.filter((project) => project.kind === item).length;
}

export default function Projects() {
  const [filter, setFilter] = useState("Всички");
  const [active, setActive] = useState(null);
  const closeRef = useRef(null);
  const swipe = useRef(null);
  const [drag, setDrag] = useState(0);

  useEffect(() => {
    document.title = "Проекти — X HOME";
  }, []);

  const visible = projects.filter((project) => filter === "Всички" || project.kind === filter);
  const activeIndex = active ? visible.findIndex((project) => project.id === active.id) : -1;
  const open = Boolean(active);

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    if (!active) return undefined;

    function onKey(event) {
      if (event.key === "Escape") {
        setActive(null);
        return;
      }
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const step = event.key === "ArrowRight" ? 1 : -1;
      setActive((current) => {
        if (!current) return current;
        const list = projects.filter((project) => filter === "Всички" || project.kind === filter);
        const index = list.findIndex((project) => project.id === current.id);
        if (list.length < 2 || index < 0) return current;
        return list[(index + step + list.length) % list.length];
      });
    }

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, filter]);

  function step(direction) {
    if (visible.length < 2 || activeIndex < 0) return;
    const next = (activeIndex + direction + visible.length) % visible.length;
    setActive(visible[next]);
  }

  function onSwipeStart(event) {
    if (event.target.closest("button") || visible.length < 2) return;
    swipe.current = { x: event.clientX, y: event.clientY, id: event.pointerId };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onSwipeMove(event) {
    if (!swipe.current || swipe.current.id !== event.pointerId) return;
    const dx = event.clientX - swipe.current.x;
    const dy = event.clientY - swipe.current.y;
    if (Math.abs(dy) > Math.abs(dx)) return;
    setDrag(dx);
  }

  function onSwipeEnd(event) {
    if (!swipe.current || swipe.current.id !== event.pointerId) return;
    const dx = event.clientX - swipe.current.x;
    const dy = event.clientY - swipe.current.y;
    swipe.current = null;
    setDrag(0);
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return;
    step(dx < 0 ? 1 : -1);
  }

  return (
    <>
      <header className="folio-hero">
        <div className="wrap folio-top">
          <div>
            <p className="eyebrow">Галерия</p>
            <h1>
              Проекти<em>.</em>
            </h1>
          </div>
          <p className="folio-stat">
            <span>{String(projects.length).padStart(2, "0")}</span>
            <small>обекта</small>
          </p>
        </div>
      </header>

      <div className="folio-bar">
        <div className="wrap filters" role="group" aria-label="Филтър на проекти">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={filter === item}
              className={filter === item ? "active" : ""}
              onClick={() => setFilter(item)}
            >
              {item}
              <em>{String(countFor(item)).padStart(2, "0")}</em>
            </button>
          ))}
        </div>
      </div>

      <section className="folio-board">
        <div className="wrap folio">
          {visible.map((project, index) => {
            const number = String(projects.findIndex((item) => item.id === project.id) + 1).padStart(2, "0");
            const lead = index === 0;
            return (
              <button
                key={project.id}
                type="button"
                className={lead ? "folio-card folio-lead" : "folio-card"}
                onClick={() => setActive(project)}
              >
                <span className="folio-frame">
                  <span className="folio-shot">
                    <img
                      src={project.image}
                      alt={project.title}
                      width={project.width}
                      height={project.height}
                      loading={lead ? "eager" : "lazy"}
                      decoding="async"
                    />
                  </span>
                </span>
                {lead ? (
                  <span className="folio-copy">
                    <span className="folio-giant">{number}</span>
                    <span className="folio-copy-body">
                      <small>{project.kind}</small>
                      <strong>{project.title}</strong>
                      <em>{project.place}</em>
                      <span>{project.summary}</span>
                    </span>
                  </span>
                ) : (
                  <span className="folio-meta">
                    <span className="folio-no">{number}</span>
                    <span>
                      <small>{project.kind}</small>
                      <strong>{project.title}</strong>
                      <em>
                        {project.place} · {project.summary}
                      </em>
                    </span>
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      <section className="folio-next">
        <div className="wrap">
          <h2>
            Вашият<em> дом.</em>
          </h2>
          <Link className="btn btn-gold" to="/kontakti">
            Оглед
          </Link>
        </div>
      </section>

      {active ? (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={active.title}>
          <button type="button" className="lightbox-backdrop" aria-label="Затвори" onClick={() => setActive(null)} />
          <button ref={closeRef} type="button" className="lightbox-close" aria-label="Затвори" onClick={() => setActive(null)}>
            ×
          </button>
          <figure
            className={drag ? "is-swiping" : ""}
            onPointerDown={onSwipeStart}
            onPointerMove={onSwipeMove}
            onPointerUp={onSwipeEnd}
            onPointerCancel={onSwipeEnd}
          >
            <img
              src={active.image}
              alt={active.title}
              style={drag ? { transform: `translateX(${drag}px)` } : undefined}
              draggable="false"
            />
            <figcaption className="lightbox-caption">
              <div>
                <small>
                  {String(projects.findIndex((item) => item.id === active.id) + 1).padStart(2, "0")} · {active.kind}
                </small>
                <strong>{active.title}</strong>
                <span>
                  {active.place} · {active.summary}
                </span>
              </div>
              {visible.length > 1 ? (
                <div className="lightbox-nav">
                  <button type="button" onClick={() => step(-1)} aria-label="Предишен проект">
                    ←
                  </button>
                  <button type="button" onClick={() => step(1)} aria-label="Следващ проект">
                    →
                  </button>
                </div>
              ) : null}
            </figcaption>
          </figure>
        </div>
      ) : null}
    </>
  );
}
