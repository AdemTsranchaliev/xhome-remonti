import { useState } from "react";
import { faqs } from "../data";

export default function FaqList({ items = faqs }) {
  const [open, setOpen] = useState(-1);

  return (
    <div className="faq">
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <article key={item.q} className={isOpen ? "open" : ""}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? -1 : index)}
            >
              <span>{item.q}</span>
              <i aria-hidden="true">{isOpen ? "–" : "+"}</i>
            </button>
            {isOpen ? <p>{item.a}</p> : null}
          </article>
        );
      })}
    </div>
  );
}
