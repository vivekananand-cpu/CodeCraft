import { useLang } from "../i18n/LanguageContext";

export default function HowItWorks() {
  const { t } = useLang();
  const h = t.how;

  return (
    <section className="section section-alt" id="how-it-works">
      <div className="container">
        <div className="section-head centered">
          <span className="eyebrow">{h.eyebrow}</span>
          <h2>{h.title}</h2>
          <p className="section-desc">{h.desc}</p>
        </div>

        <div className="steps-grid">
          {h.steps.map((step, i) => (
            <article className="step-card" key={i}>
              <div className="step-badge">{h.step(String(i + 1).padStart(2, "0"))}</div>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          ))}
        </div>

        <div className="roadmaps-wrap">
          {h.roadmaps.map((r, idx) => (
            <div className="roadmap-card" key={idx}>
              <div className="roadmap-head">
                <span className="roadmap-tag">{r.tag}</span>
                <h3>{r.title}</h3>
              </div>
              <div className="roadmap-flow">
                {r.nodes.flatMap((node, i) => [
                  i > 0 && (
                    <span className="flow-arrow" key={`a${i}`}>
                      {r.joiner}
                    </span>
                  ),
                  <span className="flow-node" key={node}>
                    {node}
                  </span>,
                ])}
              </div>
              <p>{r.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
