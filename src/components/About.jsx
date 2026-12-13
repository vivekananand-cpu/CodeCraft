const TAGS = ["DSA", "Python", "JavaScript", "React.js", "Node.js"];

const FACTS = [
  { k: "Format", v: "Live Interactive (1-on-1 & Micro-Batches)" },
  { k: "Style", v: "First Principles + Live Debugging" },
  { k: "Support", v: "Code Reviews & Doubt Support" },
];

const PILLARS = [
  {
    title: "Mental Models First",
    body: "Understand memory, scope, async flow, and architecture — not just copy-paste recipes.",
  },
  {
    title: "Bugs Are Teaching Moments",
    body: "We debug live together so reading stack traces and fixing errors becomes second nature.",
  },
  {
    title: "Line-by-Line Code Review",
    body: "Every project you submit gets personal feedback on structure, naming, and edge cases.",
  },
  {
    title: "Learn at Your Pace",
    body: "Small cohorts and flexible 1-on-1 tracks tailored to school, college, or career switchers.",
  },
];

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container about-grid">
        <div className="mentor-card-wrap">
          <div className="mentor-card">
            <img src="/vivek.jpeg" alt="Vivek" className="mentor-photo" />

            <div className="mentor-card-body">
              <h3>Vivek Thorat</h3>
              <p className="mentor-role">Software Engineer &amp; Coding Mentor</p>

              <div className="mentor-tags">
                {TAGS.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <ul className="mentor-facts">
                {FACTS.map((f) => (
                  <li key={f.k}>
                    <span className="fact-k">{f.k}</span>
                    <span className="fact-v">{f.v}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="about-copy">
          <span className="eyebrow">ABOUT YOUR MENTOR</span>
          <h2>Hi, I’m Vivek — I Teach You How Real Engineers Think.</h2>
          <p className="about-lead">
            Most students don’t struggle with coding because it’s too hard — they struggle because tutorials skip the{" "}
            <em>“why”</em> and jump straight into memorizing syntax.
          </p>
          <p className="about-body">
            I started these classes to give students the mentorship I wished I had when learning to code: clear mental
            models, patient live explanations, and real hands-on building from day one. Whether you’re a school/college
            student preparing for placements with <strong>DSA</strong>, starting fresh with{" "}
            <strong>Python</strong>, or building modern web apps with{" "}
            <strong>JavaScript, React.js &amp; Node.js</strong>, we write every line together and debug errors in real
            time so nothing feels like magic.
          </p>

          <div className="pillars-grid">
            {PILLARS.map((p, i) => (
              <div className="pillar-card" key={p.title}>
                <span className="pillar-num">{String(i + 1).padStart(2, "0")}</span>
                <h4>{p.title}</h4>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
