export const EXTRA_COURSE_OPTIONS = [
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
      courseTitle: "Interview-Ready DSA",
      reason:
        experience === "beginner"
          ? "Start from the basics and learn the most-asked interview patterns step by step — ideal for placements and coding interviews."
          : "Since you already know basic syntax, jump straight into the most-asked interview patterns and timed mock rounds.",
      path: ["Problem-Solving Basics", "Most-Asked Patterns", "Mock Interviews"],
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

  if (goal === "java") {
    return {
      tag: "ENTERPRISE BACKEND TRACK",
      courseId: "java",
      courseTitle: "Java Backend with Hibernate",
      reason:
        experience === "beginner"
          ? "Start with Core Java and OOP from scratch, then learn to connect your code to real databases with SQL, JDBC and Hibernate."
          : "Use your basics to master OOP, collections and Java 8, then build database-backed applications with Hibernate ORM.",
      path: ["Core Java & OOP", "SQL & JDBC", "Hibernate ORM"],
    };
  }

  // Default: goal === "web"
  return {
    tag: experience === "js-ready" ? "FAST-TRACK FULL-STACK" : "WEB DEVELOPMENT LAUNCHPAD",
    courseId: "fullstack",
    courseTitle: "Full-Stack Web Development",
    reason:
      experience === "js-ready"
        ? "You already know JavaScript, so you'll move quickly through the basics and spend most of your time on React.js, Node.js APIs and deployment."
        : "One connected path: learn modern JavaScript, build interfaces with React.js, then power them with Node.js & Express — and deploy it all live.",
    path: ["JavaScript", "React.js", "Node.js & Deploy"],
  };
}
