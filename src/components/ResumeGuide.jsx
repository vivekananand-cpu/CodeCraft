import { useLang } from "../i18n/LanguageContext";

// The sample resume stays in English on purpose: real developer resumes are written in English.
function SampleResume() {
  return (
    <div className="resume-paper" aria-hidden="true">
      <header className="resume-top">
        <h4>Your Name</h4>
        <p>Full-Stack Developer · you@email.com · github.com/you · linkedin.com/in/you</p>
      </header>

      <section>
        <h5>Summary</h5>
        <p>
          Computer science student who builds full-stack web apps with React and Node.js. Strong in DSA
          with 300+ problems solved, and comfortable shipping projects end to end.
        </p>
      </section>

      <section>
        <h5>Skills</h5>
        <p>JavaScript, Python, React.js, Node.js, Express, MongoDB, SQL, Git, REST APIs, DSA</p>
      </section>

      <section>
        <h5>Projects</h5>
        <div className="resume-item">
          <div className="resume-row">
            <strong>DevBoard — Task Manager</strong>
            <span>React · Node · MongoDB</span>
          </div>
          <ul>
            <li>Built a Kanban board with drag-and-drop and JWT auth, used by 50+ classmates.</li>
            <li>Cut API response time by 40% with indexed queries and caching.</li>
          </ul>
        </div>
        <div className="resume-item">
          <div className="resume-row">
            <strong>PyStock — Price Tracker</strong>
            <span>Python · Flask</span>
          </div>
          <ul>
            <li>Scraped and charted daily prices for 200+ products with email alerts.</li>
          </ul>
        </div>
      </section>

      <section>
        <h5>Education</h5>
        <div className="resume-row">
          <strong>B.E. Computer Engineering</strong>
          <span>2022 – 2026</span>
        </div>
        <p>XYZ College of Engineering · CGPA 8.6 / 10</p>
      </section>

      <section>
        <h5>Achievements</h5>
        <ul>
          <li>Top 5% in college hackathon; 3★ on competitive coding platforms.</li>
        </ul>
      </section>
    </div>
  );
}

export default function ResumeGuide() {
  const { t } = useLang();
  const r = t.resume;

  return (
    <section className="section" id="resume">
      <div className="container">
        <div className="section-head centered">
          <span className="eyebrow">{r.eyebrow}</span>
          <h2>{r.title}</h2>
          <p className="section-desc">{r.desc}</p>
        </div>

        <div className="resume-grid">
          <div className="resume-features">
            <ul className="resume-steps">
              {r.features.map((f, i) => (
                <li className="resume-step" key={i}>
                  <span className="resume-step-check" aria-hidden="true">✓</span>
                  <div>
                    <h3>{f.title}</h3>
                    <p>{f.body}</p>
                  </div>
                </li>
              ))}
            </ul>
            <a href="#enroll" className="btn btn-primary resume-cta">
              {r.bookDemo}
            </a>
          </div>

          <div className="resume-preview">
            <SampleResume />
            <div className="resume-lock">
              <div className="resume-lock-card">
                <span className="resume-lock-icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                    strokeLinecap="round" strokeLinejoin="round">
                    <rect x="4" y="11" width="16" height="10" rx="2" />
                    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                  </svg>
                </span>
                <h3>{r.lockTitle}</h3>
                <p>{r.lockBody}</p>
                <a href="#enroll" className="btn btn-primary btn-sm">{r.bookDemo}</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
