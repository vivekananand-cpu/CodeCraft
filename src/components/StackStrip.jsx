const STACK = [
  { id: "dsa", color: "#3b82f6", label: "DSA Mastery" },
  { id: "python", color: "#f59e0b", label: "Python 3" },
  { id: "javascript", color: "#eab308", label: "JavaScript ES6+" },
  { id: "react", color: "#06b6d4", label: "React.js" },
  { id: "nodejs", color: "#10b981", label: "Node.js & Express" },
];

export default function StackStrip({ onOpenCourse }) {
  return (
    <section className="stack-strip" aria-label="Technologies taught">
      <div className="container stack-inner">
        <span className="stack-label">CURRICULUM STACK</span>
        <div className="stack-pills">
          {STACK.map((item) => (
            <a key={item.id} href="#courses" className="stack-chip" onClick={() => onOpenCourse(item.id)}>
              <span className="dot" style={{ background: item.color }}></span>
              {item.label}
            </a>
          ))}
          <span className="stack-chip muted">
            <span className="dot" style={{ background: "#a855f7" }}></span>Git, SQL &amp; System Logic
          </span>
        </div>
      </div>
    </section>
  );
}
