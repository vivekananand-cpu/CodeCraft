import { useLang } from "../i18n/LanguageContext";

const STACK = [
  { id: "dsa", color: "#3b82f6" },
  { id: "python", color: "#f59e0b" },
  { id: "fullstack", color: "#06b6d4" },
  { id: "java", color: "#ef4444" },
];

export default function StackStrip({ onOpenCourse }) {
  const { t } = useLang();
  return (
    <section className="stack-strip" aria-label={t.stack.aria}>
      <div className="container stack-inner">
        <span className="stack-label">{t.stack.label}</span>
        <div className="stack-pills">
          {STACK.map((item) => (
            <a key={item.id} href="#courses" className="stack-chip" onClick={() => onOpenCourse(item.id)}>
              <span className="dot" style={{ background: item.color }}></span>
              {t.stack.items[item.id]}
            </a>
          ))}
          <span className="stack-chip muted">
            <span className="dot" style={{ background: "#a855f7" }}></span>{t.stack.extra}
          </span>
        </div>
      </div>
    </section>
  );
}
