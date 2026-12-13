import { useState } from "react";
import { FAQS } from "../data/courses";

export default function Faq() {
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
          <span className="eyebrow">COMMON QUESTIONS</span>
          <h2>Frequently Asked Questions</h2>
        </div>

        <div className="faq-list">
          {FAQS.map((item, idx) => {
            const isOpen = openSet.has(idx);
            return (
              <div className={`faq-item${isOpen ? " open" : ""}`} key={item.q}>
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
