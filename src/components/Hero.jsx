import CodePlayground from "./CodePlayground";
import { useLang } from "../i18n/LanguageContext";

export default function Hero() {
  const { t } = useLang();
  const h = t.hero;

  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="live-pill">
            <span className="pulse-dot" aria-hidden="true"></span>
            <span>{h.pill}</span>
          </div>

          <h1>
            {h.titleA}{" "}
            <span className="gradient-text">{h.titleB}</span>
          </h1>

          <p className="hero-subtitle">{h.subtitle}</p>

          <div className="hero-cta-row">
            <a href="#enroll" className="btn btn-primary btn-lg">
              <span>{h.ctaDemo}</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
            <a href="#courses" className="btn btn-ghost btn-lg">{h.ctaCourses}</a>
          </div>

          <div className="hero-metrics">
            {h.metrics.flatMap((m, i) => [
              i > 0 && <div className="metric-divider" aria-hidden="true" key={`d${i}`}></div>,
              <div className="metric-item" key={i}>
                <strong>{m.k}</strong>
                <span>{m.v}</span>
              </div>,
            ])}
          </div>
        </div>

        <CodePlayground />
      </div>
    </section>
  );
}
