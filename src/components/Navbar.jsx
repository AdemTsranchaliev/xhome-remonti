import { useState } from "react";
import { NavLink } from "react-router-dom";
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
  const close = () => setOpen(false);

  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <NavLink to="/" className="brand-link" onClick={close} aria-label="X HOME начало">
          <Logo />
        </NavLink>

        <nav className={`nav-links ${open ? "open" : ""}`} aria-label="Основно меню">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={close}
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
            >
              {link.label}
            </NavLink>
          ))}
          <a className="nav-phone" href={`tel:${phone}`}>
            {phoneDisplay}
          </a>
          <NavLink to="/kontakti" className="btn btn-gold btn-sm" onClick={close}>
            Запитване и оглед
          </NavLink>
        </nav>

        <button
          className="nav-toggle"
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
