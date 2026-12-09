import { useEffect } from "react";
import InquiryForm from "../components/InquiryForm";
import { email, facebook, owner, phone, phoneDisplay, tiktok } from "../data";

export default function Contact() {
  useEffect(() => {
    document.title = "Контакти — X HOME";
  }, []);

  return (
    <>
      <header className="page-hero">
        <div className="wrap">
          <p className="eyebrow">Запитване и оглед</p>
          <h1>Нека обсъдим вашия обект.</h1>
          <p className="lede">
            Безплатна първоначална консултация. След оглед и разговор изготвяме оферта, съобразена
            с обема, материалите и бюджета.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="wrap contact-grid">
          <aside className="contact-aside">
            <p className="eyebrow">Директно</p>
            <a className="contact-phone" href={`tel:${phone}`}>
              {phoneDisplay}
            </a>
            <a className="contact-mail" href={`mailto:${email}`}>
              {email}
            </a>
            <p>
              {owner}, собственик
              <br />
              Пловдив, Пазарджик и региона
            </p>
            <div className="socials dark">
              <a href={facebook} target="_blank" rel="noreferrer">
                Facebook
              </a>
              <a href={tiktok} target="_blank" rel="noreferrer">
                TikTok
              </a>
            </div>
          </aside>
          <InquiryForm />
        </div>
      </section>
    </>
  );
}
