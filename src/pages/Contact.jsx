import { useEffect } from "react";
import InquiryForm from "../components/InquiryForm";
import { areas, email, facebook, owner, phone, phoneDisplay, tiktok } from "../data";

const steps = [
  { icon: "phone", title: "Обаждане", text: "Казвате какво ви трябва." },
  { icon: "pin", title: "Оглед", text: "Идваме на място, безплатно." },
  { icon: "file", title: "Оферта", text: "Ясна цена и срок." },
];

function Icon({ name }) {
  if (name === "facebook") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path fill="currentColor" d="M14.2 8.2V6.4c0-.8.4-1.1 1.2-1.1H17V3h-2.2C12.2 3 11 4.4 11 6.6v1.6H9v2.6h2V21h3.2v-10.2h2.4l.4-2.6h-2.8z" />
      </svg>
    );
  }
  if (name === "tiktok") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M14 3.2c.6 2.5 2.2 4.1 4.6 4.5v2.7a7 7 0 0 1-4.2-1.4v6.7a5.4 5.4 0 1 1-5.4-5.4c.3 0 .7 0 1 .1v2.8a2.7 2.7 0 1 0 1.9 2.6V3.2H14z"
        />
      </svg>
    );
  }
  const paths = {
    phone: (
      <path d="M7 3.5h2.4l1.3 3.2-1.8 1.1a11 11 0 0 0 5.3 5.3l1.1-1.8 3.2 1.3V15a2 2 0 0 1-2.2 2A13.5 13.5 0 0 1 5 6.7 2 2 0 0 1 7 3.5z" />
    ),
    mail: (
      <>
        <rect x="3.5" y="5.5" width="17" height="13" rx="1.5" />
        <path d="M4 7l8 6 8-6" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="3.2" />
        <path d="M5.5 19.2c1.2-3 3.3-4.5 6.5-4.5s5.3 1.5 6.5 4.5" />
      </>
    ),
    pin: (
      <>
        <path d="M12 21s6-5.1 6-10a6 6 0 1 0-12 0c0 4.9 6 10 6 10z" />
        <circle cx="12" cy="11" r="2" />
      </>
    ),
    file: (
      <>
        <path d="M7 3.5h7l5 5V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1z" />
        <path d="M14 3.5V9h5M9 13h6M9 17h4" />
      </>
    ),
  };
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

export default function Contact() {
  useEffect(() => {
    document.title = "Контакти — X HOME";
  }, []);

  return (
    <>
      <header className="reach">
        <div className="wrap reach-grid">
          <div>
            <p className="eyebrow">Контакти</p>
            <h1>
              Оглед
              <em>лично.</em>
            </h1>
            <p className="reach-lead">
              Обадете се или оставете запитване. Отговаря {owner} — без кол център.
            </p>
          </div>
          <div className="reach-board">
            <a className="reach-tile wide" href={`tel:${phone}`}>
              <span className="reach-ico">
                <Icon name="phone" />
              </span>
              <span>
                <small>Телефон</small>
                <strong>{phoneDisplay}</strong>
              </span>
            </a>
            <a className="reach-tile" href={`mailto:${email}`}>
              <span className="reach-ico">
                <Icon name="mail" />
              </span>
              <span>
                <small>Имейл</small>
                <strong>{email}</strong>
              </span>
            </a>
            <div className="reach-tile">
              <span className="reach-ico">
                <Icon name="user" />
              </span>
              <span>
                <small>Отговаря</small>
                <strong>{owner}</strong>
              </span>
            </div>
            <a className="reach-tile" href={facebook} target="_blank" rel="noreferrer">
              <span className="reach-ico">
                <Icon name="facebook" />
              </span>
              <span>
                <small>Социални</small>
                <strong>Facebook</strong>
              </span>
            </a>
            <a className="reach-tile" href={tiktok} target="_blank" rel="noreferrer">
              <span className="reach-ico">
                <Icon name="tiktok" />
              </span>
              <span>
                <small>Социални</small>
                <strong>TikTok</strong>
              </span>
            </a>
            <div className="reach-tile wide place">
              <span className="reach-ico">
                <Icon name="pin" />
              </span>
              <span>
                <small>Район</small>
                <strong>Пловдив, Пазарджик и региона</strong>
              </span>
            </div>
          </div>
        </div>
      </header>

      <section className="section reach-body">
        <div className="wrap reach-layout">
          <div className="reach-form">
            <div className="reach-form-head">
              <p className="eyebrow">Форма</p>
              <h2>Запитване.</h2>
            </div>
            <InquiryForm />
          </div>
          <aside className="reach-facts">
            <p className="eyebrow">Как става</p>
            <ol className="reach-path">
              {steps.map((step, index) => (
                <li key={step.title}>
                  <span className="reach-ico">
                    <Icon name={step.icon} />
                  </span>
                  <span>
                    <small>0{index + 1}</small>
                    <strong>{step.title}</strong>
                    <em>{step.text}</em>
                  </span>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>

      <section className="section section-tight reach-areas">
        <div className="wrap">
          <p className="eyebrow">Работим в</p>
          <ul className="reach-places">
            {areas.map((area) => (
              <li key={area}>
                <Icon name="pin" />
                {area === "региона" ? "Регион" : area}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
