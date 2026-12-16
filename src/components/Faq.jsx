import { useState } from "react";
import { useLang } from "../i18n/LanguageContext";

export default function Faq() {
  const { t } = useLang();
  const [openSet, setOpenSet] = useState(() => new Set([0]));

  const toggle = (idx) =>
    setOpenSet((prev) => {
      const next = new Set(prev);
      next.has(idx) ? next.delete(idx) : next.add(idx);
      return next;
    });

  return (
    <section className="section" id="faq">
      <div className="container faq-wrap">
        <div className="section-head centered">
          <span className="eyebrow">{t.faq.eyebrow}</span>
          <h2>{t.faq.title}</h2>
        </div>

        <div className="faq-list">
          {t.faq.items.map((item, idx) => {
            const isOpen = openSet.has(idx);
            return (
              <div className={`faq-item${isOpen ? " open" : ""}`} key={idx}>
                <button type="button" className="faq-trigger" aria-expanded={isOpen} onClick={() => toggle(idx)}>
                  <span>{item.q}</span>
                  <span className="faq-plus" aria-hidden="true">+</span>
                </button>
                <div className="faq-panel" hidden={!isOpen}>
                  <p>{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
