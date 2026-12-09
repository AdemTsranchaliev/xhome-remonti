import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import Logo from "./Logo";
import { phone, phoneDisplay } from "../data";

const links = [
  { to: "/uslugi", label: "Услуги" },
  { to: "/proekti", label: "Проекти" },
  { to: "/za-nas", label: "За нас" },
  { to: "/kontakti", label: "Контакти" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const { pathname } = useLocation();
  const home = pathname === "/";
  const clear = home && !solid && !open;

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className={`nav${clear ? " nav-clear" : ""}${open ? " nav-open" : ""}`}>
      <div className="wrap nav-inner">
        <NavLink to="/" className="brand-link" aria-label="X HOME начало">
          <Logo light={clear || open} />
        </NavLink>

        <div className={`nav-panel${open ? " open" : ""}`}>
          <nav className="nav-links" aria-label="Основно меню">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="nav-actions">
            <a className="nav-phone" href={`tel:${phone}`}>
              {phoneDisplay}
            </a>
            <NavLink to="/kontakti" className="btn btn-gold btn-sm">
              Оглед
            </NavLink>
          </div>
        </div>

        <button
          className={`nav-toggle${open ? " is-open" : ""}`}
          type="button"
          aria-expanded={open}
          aria-label={open ? "Затвори менюто" : "Отвори менюто"}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
