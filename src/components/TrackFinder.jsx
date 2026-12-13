import { Fragment, useState } from "react";
import { computeRecommendation } from "../lib/courses";

const QUESTIONS = [
  {
    key: "experience",
    label: "1. Your current coding experience",
    options: [
      { value: "beginner", label: "Total Beginner" },
      { value: "basics", label: "Know Basic Syntax" },
      { value: "js-ready", label: "Know JS, Want Full-Stack" },
    ],
  },
  {
    key: "goal",
    label: "2. What do you want to achieve first?",
    options: [
      { value: "web", label: "Build Websites & Apps" },
      { value: "dsa", label: "Crack Interviews & DSA" },
      { value: "automation", label: "Python, Automation & Logic" },
      { value: "backend", label: "APIs, Databases & Servers" },
    ],
  },
];

export default function TrackFinder({ onViewSyllabus, onEnroll }) {
  const [answers, setAnswers] = useState({ experience: "beginner", goal: "web" });
  const rec = computeRecommendation(answers);

  return (
    <section className="section section-alt" id="track-finder">
      <div className="container">
        <div className="finder-card">
          <div className="finder-left">
            <span className="eyebrow">NOT SURE WHERE TO START?</span>
            <h2>Find Your Ideal Coding Track in 15 Seconds</h2>
            <p className="section-desc">
              Pick your current level and what excites you most — get a personalized starting point and learning path.
            </p>

            <div className="quiz-groups">
              {QUESTIONS.map((q) => (
                <div className="quiz-group" key={q.key}>
                  <label className="quiz-label">{q.label}</label>
                  <div className="quiz-options">
                    {q.options.map((opt) => (
                      <button
                        key={opt.value}
                        className={`quiz-opt${answers[q.key] === opt.value ? " active" : ""}`}
                        onClick={() => setAnswers((a) => ({ ...a, [q.key]: opt.value }))}
                      >
                        {opt.label}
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
              <h3>Start with {rec.courseTitle}</h3>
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
                Inspect Syllabus
              </button>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => onEnroll(rec.courseTitle)}>
                Book Free Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
