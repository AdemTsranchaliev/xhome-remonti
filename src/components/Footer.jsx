import { Link } from "react-router-dom";
import Logo from "./Logo";
import { email, facebook, owner, phone, phoneDisplay, tiktok } from "../data";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <Logo light />
          <p className="footer-lead">
            Цялостен ремонт на дом или офис – от първата идея до последния детайл.
            Пловдив, Пазарджик и региона.
          </p>
        </div>
        <div>
          <p className="footer-label">Страници</p>
          <Link to="/uslugi">Услуги</Link>
          <Link to="/proekti">Проекти</Link>
          <Link to="/za-nas">За нас</Link>
          <Link to="/kontakti">Запитване и оглед</Link>
          <Link to="/poveritelnost">Поверителност</Link>
        </div>
        <div>
          <p className="footer-label">Контакт</p>
          <a href={`tel:${phone}`}>{phoneDisplay}</a>
          <a href={`mailto:${email}`}>{email}</a>
          <p className="footer-owner">{owner}, собственик</p>
          <div className="socials">
            <a href={facebook} target="_blank" rel="noreferrer">
              Facebook
            </a>
            <a href={tiktok} target="_blank" rel="noreferrer">
              TikTok
            </a>
          </div>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© {year} X HOME</span>
        <span>Вътрешни ремонти до ключ</span>
      </div>
    </footer>
  );
}
