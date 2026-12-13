const STEPS = [
  {
    title: "Free 30-Min Trial & Roadmap",
    body: "We hop on a live call, test your comfort level, write a quick snippet together, and pick the exact track that fits your goals.",
  },
  {
    title: "Live Interactive Coding",
    body: "No passive lectures. You code alongside me in small batches or 1-on-1, ask questions anytime, and get every session’s recording.",
  },
  {
    title: "Build & Ship Real Projects",
    body: "Every module ends with a tangible project — CLI tools, APIs, dashboards, or full-stack web apps you can show on GitHub.",
  },
  {
    title: "Doubt Support & Career Polish",
    body: "Between classes, get fast help when stuck, plus code reviews, Git habits, and interview problem-solving drills.",
  },
];

const ROADMAPS = [
  {
    tag: "POPULAR COMBO TRACK",
    title: "Full-Stack JavaScript Developer",
    nodes: ["Modern JavaScript", "React.js Studio", "Node.js Backend"],
    joiner: "→",
    body: "Go from zero web knowledge to building and deploying complete frontend + backend web applications.",
  },
  {
    tag: "COMPUTER SCIENCE & INTERVIEWS",
    title: "Core Logic & Problem-Solving Track",
    nodes: ["Python Foundations", "DSA Mastery"],
    joiner: "+",
    body: "Build rock-solid programming intuition, fast scripting skills, and deep algorithmic mastery for exams and tech interviews.",
  },
];

export default function HowItWorks() {
  return (
    <section className="section section-alt" id="how-it-works">
      <div className="container">
        <div className="section-head centered">
          <span className="eyebrow">THE LEARNING EXPERIENCE</span>
          <h2>Why Students Fall in Love With These Classes</h2>
          <p className="section-desc">
            A clear, supportive rhythm that turns confusion into confidence week after week.
          </p>
        </div>

        <div className="steps-grid">
          {STEPS.map((step, i) => (
            <article className="step-card" key={step.title}>
              <div className="step-badge">Step {String(i + 1).padStart(2, "0")}</div>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          ))}
        </div>

        <div className="roadmaps-wrap">
          {ROADMAPS.map((r) => (
            <div className="roadmap-card" key={r.title}>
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
