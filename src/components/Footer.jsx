import { Link } from "react-router-dom";
import Logo from "./Logo";
import { email, facebook, owner, phone, phoneDisplay, tiktok } from "../data";

const year = new Date().getFullYear();

const pages = [
  { to: "/uslugi", label: "Услуги" },
  { to: "/proekti", label: "Проекти" },
  { to: "/za-nas", label: "За нас" },
  { to: "/kontakti", label: "Контакти" },
  { to: "/poveritelnost", label: "Поверителност" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-top">
        <div>
          <Logo light />
          <p className="footer-lead">Пловдив · Пазарджик · регион</p>
        </div>
        <a className="footer-phone" href={`tel:${phone}`}>
          {phoneDisplay}
        </a>
      </div>
      <nav className="wrap footer-nav" aria-label="Долно меню">
        {pages.map((page) => (
          <Link key={page.to} to={page.to}>
            {page.label}
          </Link>
        ))}
      </nav>
      <div className="wrap footer-meta">
        <span>
          © {year} X HOME · {owner}
        </span>
        <span className="footer-socials">
          <a href={`mailto:${email}`}>{email}</a>
          <a className="social-icon" href={facebook} target="_blank" rel="noreferrer" aria-label="Facebook">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M14.2 8.2V6.4c0-.8.4-1.1 1.2-1.1H17V3h-2.2C12.2 3 11 4.4 11 6.6v1.6H9v2.6h2V21h3.2v-10.2h2.4l.4-2.6h-2.8z"
              />
            </svg>
          </a>
          <a className="social-icon" href={tiktok} target="_blank" rel="noreferrer" aria-label="TikTok">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M14 3.2c.6 2.5 2.2 4.1 4.6 4.5v2.7a7 7 0 0 1-4.2-1.4v6.7a5.4 5.4 0 1 1-5.4-5.4c.3 0 .7 0 1 .1v2.8a2.7 2.7 0 1 0 1.9 2.6V3.2H14z"
              />
            </svg>
          </a>
        </span>
      </div>
    </footer>
  );
}
