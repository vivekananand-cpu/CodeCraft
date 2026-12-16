import { Fragment, useState } from "react";
import { computeRecommendation } from "../lib/courses";
import { useLang } from "../i18n/LanguageContext";

const QUESTIONS = [
  { key: "experience", options: ["beginner", "basics", "js-ready"] },
  { key: "goal", options: ["web", "dsa", "automation", "java"] },
];

export default function TrackFinder({ onViewSyllabus, onEnroll }) {
  const { t } = useLang();
  const f = t.finder;
  const [answers, setAnswers] = useState({ experience: "beginner", goal: "web" });
  const rec = computeRecommendation(answers, f.recs);

  return (
    <section className="section section-alt" id="track-finder">
      <div className="container">
        <div className="finder-card">
          <div className="finder-left">
            <span className="eyebrow">{f.eyebrow}</span>
            <h2>{f.title}</h2>
            <p className="section-desc">{f.desc}</p>

            <div className="quiz-groups">
              {QUESTIONS.map((q) => (
                <div className="quiz-group" key={q.key}>
                  <label className="quiz-label">{f.questions[q.key].label}</label>
                  <div className="quiz-options">
                    {q.options.map((value) => (
                      <button
                        key={value}
                        className={`quiz-opt${answers[q.key] === value ? " active" : ""}`}
                        onClick={() => setAnswers((a) => ({ ...a, [q.key]: value }))}
                      >
                        {f.questions[q.key].options[value]}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="finder-result" aria-live="polite">
            <div>
              <span className="result-tag">{rec.tag}</span>
              <h3>{f.startWith(rec.courseTitle)}</h3>
            </div>
            <p>{rec.reason}</p>
            <div className="path-chain">
              {rec.path.map((step, i) => (
                <Fragment key={step}>
                  <span className="path-chip">{step}</span>
                  {i < rec.path.length - 1 && <span className="flow-arrow">→</span>}
                </Fragment>
              ))}
            </div>
            <div className="course-actions">
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => onViewSyllabus(rec.courseId)}>
                {f.inspect}
              </button>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => onEnroll(rec.courseId)}>
                {f.bookDemo}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
