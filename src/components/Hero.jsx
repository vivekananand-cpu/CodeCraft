import CodePlayground from "./CodePlayground";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="live-pill">
            <span className="pulse-dot" aria-hidden="true"></span>
            <span>Live Online Classes · Small Batches &amp; 1-on-1 Mentorship</span>
          </div>

          <h1>
            Learn to Code Like an Engineer.{" "}
            <span className="gradient-text">Build Things You’re Proud Of.</span>
          </h1>

          <p className="hero-subtitle">
            Master <strong>DSA</strong>, <strong>Python</strong>, <strong>JavaScript</strong>,{" "}
            <strong>React.js</strong>, and <strong>Node.js</strong> through live interactive sessions, real-world
            projects, and line-by-line mentor feedback — never boring slide decks.
          </p>

          <div className="hero-cta-row">
            <a href="#enroll" className="btn btn-primary btn-lg">
              <span>Book a Free Demo Class</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
            <a href="#courses" className="btn btn-ghost btn-lg">Explore All 5 Courses</a>
          </div>

          <div className="hero-metrics">
            <div className="metric-item">
              <strong>5 Core Tracks</strong>
              <span>DSA · Python · JS · React · Node</span>
            </div>
            <div className="metric-divider" aria-hidden="true"></div>
            <div className="metric-item">
              <strong>Project-First</strong>
              <span>Build 20+ real apps &amp; systems</span>
            </div>
            <div className="metric-divider" aria-hidden="true"></div>
            <div className="metric-item">
              <strong>Live Debugging</strong>
              <span>Code together on screen every class</span>
            </div>
          </div>
        </div>

        <CodePlayground />
      </div>
    </section>
  );
}
