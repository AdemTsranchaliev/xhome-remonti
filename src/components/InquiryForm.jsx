import { useState } from "react";
import { email, phoneDisplay, workTypes } from "../data";

const cities = ["Пловдив", "Пазарджик", "Пещера", "Панагюрище", "Друг град в региона"];

export default function InquiryForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "Пловдив",
    work: workTypes[0],
    message: "",
  });
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function update(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function onSubmit(event) {
    event.preventDefault();
    if (form.name.trim().length < 2 || form.phone.replace(/\D/g, "").length < 8) {
      setError("Моля, оставете име и валиден телефон, за да уговорим оглед.");
      setSent(false);
      return;
    }
    setError("");
    const body = [
      `Име: ${form.name.trim()}`,
      `Телефон: ${form.phone.trim()}`,
      `Град: ${form.city}`,
      `Услуга: ${form.work}`,
      "",
      form.message.trim() || "Моля за оглед и оферта.",
    ].join("\n");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(
      "Запитване за оглед — X HOME",
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  if (sent) {
    return (
      <div className="form-success" role="status">
        <p className="eyebrow">Запитването е подготвено</p>
        <h3>Отваря се имейл до {email}</h3>
        <p>
          Ако пощенският клиент не се отвори, обадете се директно на{" "}
          <strong>{phoneDisplay}</strong>. Първоначалният оглед и консултацията са безплатни.
        </p>
        <button type="button" className="btn btn-line" onClick={() => setSent(false)}>
          Ново запитване
        </button>
      </div>
    );
  }

  return (
    <form className="inquiry" onSubmit={onSubmit} noValidate>
      <label>
        Име
        <input name="name" value={form.name} onChange={update} autoComplete="name" placeholder="Вашето име" />
      </label>
      <label>
        Телефон
        <input
          name="phone"
          value={form.phone}
          onChange={update}
          autoComplete="tel"
          inputMode="tel"
          placeholder="08…"
        />
      </label>
      <label>
        Град
        <select name="city" value={form.city} onChange={update}>
          {cities.map((city) => (
            <option key={city}>{city}</option>
          ))}
        </select>
      </label>
      <label>
        Какво ви трябва
        <select name="work" value={form.work} onChange={update}>
          {workTypes.map((work) => (
            <option key={work}>{work}</option>
          ))}
        </select>
      </label>
      <label className="full">
        Накратко за обекта
        <textarea
          name="message"
          rows="5"
          value={form.message}
          onChange={update}
          placeholder="Квадратура, вид на ремонта, срок…"
        />
      </label>
      {error ? <p className="form-error full">{error}</p> : null}
      <div className="full form-actions">
        <button className="btn btn-gold" type="submit">
          Изпрати запитване
        </button>
        <p>Безплатен оглед. Отговаряме лично, без кол център.</p>
      </div>
    </form>
  );
}
