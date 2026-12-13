export const EXTRA_COURSE_OPTIONS = [
  "Full-Stack Track (JS + React + Node)",
  "Not sure yet — help me choose!",
];

export function normalizeCourse(raw) {
  const str = (v) => (typeof v === "string" ? v : v == null ? "" : String(v));
  const list = (v) => (Array.isArray(v) ? v.map(str) : []);
  return {
    id: str(raw.id),
    title: str(raw.title),
    tagline: str(raw.tagline),
    category: str(raw.category),
    level: str(raw.level),
    duration: str(raw.duration),
    schedule: str(raw.schedule),
    projectsCount: str(raw.projectsCount),
    accent: str(raw.accent) || "#6366f1",
    accentSoft: str(raw.accentSoft) || "rgba(99, 102, 241, 0.14)",
    iconLabel: str(raw.iconLabel),
    summary: str(raw.summary),
    highlights: list(raw.highlights),
    projects: list(raw.projects),
    syllabus: Array.isArray(raw.syllabus)
      ? raw.syllabus.map((m) => ({
          week: str(m?.week),
          title: str(m?.title),
          topics: str(m?.topics),
        }))
      : [],
  };
}

export function normalizeCourses(list) {
  return (Array.isArray(list) ? list : []).map(normalizeCourse).filter((c) => c.id && c.title);
}

export function computeRecommendation({ experience, goal }) {
  if (goal === "dsa") {
    return {
      tag: "RECOMMENDED STARTING TRACK",
      courseId: "dsa",
      courseTitle: "DSA Mastery",
      reason:
        experience === "beginner"
          ? "Build crystal-clear foundations in algorithmic thinking, data structures, and problem-solving — ideal for college exams and coding interviews."
          : "Since you already know basic syntax, jump straight into hashing, recursion, trees, graphs, dynamic programming, and interview patterns.",
      path: ["Arrays & Hashing", "Trees & Graphs", "DP & Interview Patterns"],
    };
  }

  if (goal === "automation") {
    return {
      tag: "FASTEST ON-RAMP TO CODING",
      courseId: "python",
      courseTitle: "Python Zero-to-Builder",
      reason:
        "Python lets you focus 100% on problem-solving and building useful scripts, bots, and APIs without getting bogged down by verbose syntax.",
      path: ["Python Basics", "Automation & APIs", "FastAPI + SQLite"],
    };
  }

  if (goal === "backend") {
    if (experience === "js-ready") {
      return {
        tag: "DIRECT BACKEND TRACK",
        courseId: "nodejs",
        courseTitle: "Node.js Backend Engineering",
        reason:
          "With JavaScript fundamentals already in place, you’re ready to build REST APIs, JWT authentication, databases, and WebSocket servers in Node.js.",
        path: ["Node.js Runtime", "Express & Databases", "Auth & WebSockets"],
      };
    }
    return {
      tag: "BACKEND FOUNDATIONS PATH",
      courseId: "javascript",
      courseTitle: "Modern JavaScript Deep Dive",
      reason:
        "Master async JavaScript, closures, and APIs first — then transition smoothly into Node.js Backend Engineering (or start with Python FastAPI).",
      path: ["Modern JavaScript", "Node.js & Express", "PostgreSQL & Auth"],
    };
  }

  // Default: goal === "web"
  if (experience === "js-ready") {
    return {
      tag: "NEXT-STEP FRONTEND TRACK",
      courseId: "react",
      courseTitle: "React.js UI Studio",
      reason:
        "Since you already know JavaScript basics, level up into modern component architecture, hooks, routing, and real SaaS dashboards with React.js.",
      path: ["React.js Studio", "Node.js Backend", "Full-Stack Deployment"],
    };
  }

  return {
    tag: "WEB DEVELOPMENT LAUNCHPAD",
    courseId: "javascript",
    courseTitle: "Modern JavaScript Deep Dive",
    reason:
      "Every great React & Node developer starts with deep JavaScript mastery. Build interactive browser apps first, then unlock React.js and Node.js.",
    path: ["Modern JavaScript", "React.js Studio", "Node.js Backend"],
  };
}
