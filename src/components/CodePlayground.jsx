import { useEffect, useMemo, useRef, useState } from "react";
import { PLAYGROUND_SNIPPETS } from "../data/courses";
import { highlightCode } from "../lib/highlight";

const TABS = [
  { lang: "dsa", label: "DSA" },
  { lang: "python", label: "Python" },
  { lang: "javascript", label: "JS" },
  { lang: "react", label: "React" },
  { lang: "nodejs", label: "Node.js" },
  { lang: "java", label: "Java" },
];

const LINE_DELAY_MS = 180;

export default function CodePlayground() {
  const [activeLang, setActiveLang] = useState("dsa");
  const [lines, setLines] = useState([]);
  const [status, setStatus] = useState("Ready");
  const [copied, setCopied] = useState(false);
  const [runId, setRunId] = useState(0);
  const timersRef = useRef([]);

  const snippet = PLAYGROUND_SNIPPETS[activeLang];
  const highlighted = useMemo(() => highlightCode(snippet.code), [snippet]);

  // Play the snippet's output line by line whenever a tab is picked or "Run Code" is pressed.
  useEffect(() => {
    setLines([]);
    setStatus("Running...");
    timersRef.current = snippet.output.map((line, idx) =>
      setTimeout(() => {
        setLines((prev) => [...prev, line]);
        if (idx === snippet.output.length - 1) setStatus("Executed • 0 errors");
      }, idx * LINE_DELAY_MS)
    );
    return () => timersRef.current.forEach(clearTimeout);
  }, [snippet, runId]);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(t);
  }, [copied]);

  const selectTab = (lang) => {
    setActiveLang(lang);
    setRunId((n) => n + 1);
  };

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(snippet.code);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="hero-studio" aria-label="Interactive coding playground preview">
      <div className="studio-window">
        <div className="studio-topbar">
          <div className="window-dots" aria-hidden="true">
            <span></span><span></span><span></span>
          </div>
          <div className="studio-tabs" role="tablist" aria-label="Language examples">
            {TABS.map((tab) => (
              <button
                key={tab.lang}
                className={`studio-tab${tab.lang === activeLang ? " active" : ""}`}
                role="tab"
                aria-selected={tab.lang === activeLang}
                onClick={() => selectTab(tab.lang)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="studio-subbar">
          <div className="file-meta">
            <span className="file-name">{snippet.filename}</span>
            <span className="lang-badge">{snippet.badge}</span>
          </div>
          <div className="studio-controls">
            <button className="mini-btn" title="Copy snippet" onClick={copyCode}>
              {copied ? "Copied ✓" : "Copy"}
            </button>
            <button className="run-btn" onClick={() => setRunId((n) => n + 1)}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
              <span>Run Code</span>
            </button>
          </div>
        </div>

        <pre className="code-canvas">
          <code dangerouslySetInnerHTML={{ __html: highlighted }} />
        </pre>

        <div className="terminal-drawer">
          <div className="terminal-head">
            <span>TERMINAL OUTPUT</span>
            <span className="terminal-status">{status}</span>
          </div>
          <div className="terminal-body" aria-live="polite">
            {lines.map((line, i) => {
              let cls = "term-line";
              if (line.startsWith("$")) cls += " cmd";
              if (line.startsWith("✓")) cls += " ok";
              return (
                <div key={i} className={cls}>
                  {line}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
