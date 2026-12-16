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

/**
 * Pick the starting course for the Track Finder answers.
 * `recs` is the language's `finder.recs` text (see i18n/en.jsx).
 */
export function computeRecommendation({ experience, goal }, recs) {
  if (goal === "dsa") {
    const r = recs.dsa;
    return {
      tag: r.tag,
      courseId: "dsa",
      courseTitle: r.courseTitle,
      reason: experience === "beginner" ? r.reasonBeginner : r.reason,
      path: r.path,
    };
  }

  if (goal === "automation") {
    const r = recs.automation;
    return { tag: r.tag, courseId: "python", courseTitle: r.courseTitle, reason: r.reason, path: r.path };
  }

  if (goal === "java") {
    const r = recs.java;
    return {
      tag: r.tag,
      courseId: "java",
      courseTitle: r.courseTitle,
      reason: experience === "beginner" ? r.reasonBeginner : r.reason,
      path: r.path,
    };
  }

  // Default: goal === "web"
  const r = recs.web;
  const jsReady = experience === "js-ready";
  return {
    tag: jsReady ? r.tagJs : r.tag,
    courseId: "fullstack",
    courseTitle: r.courseTitle,
    reason: jsReady ? r.reasonJs : r.reason,
    path: r.path,
  };
}
