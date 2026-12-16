import { useState } from "react";
import { useLang } from "../i18n/LanguageContext";

const FILTERS = ["foundations", "web", "java"];

function CourseCard({ course, onViewSyllabus, onEnroll }) {
  const { t } = useLang();
  return (
    <article
      className="course-card"
      style={{ "--course-accent": course.accent, "--course-soft": course.accentSoft }}
    >
      <div className="course-top">
        <div className="course-badge-icon">{course.iconLabel}</div>
        <span className="course-level">{course.level}</span>
      </div>

      <div>
        <h3>{course.title}</h3>
        <p className="course-tagline">{course.tagline}</p>
      </div>

      <ul className="course-highlights">
        {course.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <div className="course-meta-row">
        <span>~{course.duration}</span>
        <span>{course.schedule}</span>
        <span>{course.projectsCount}</span>
      </div>

      <a href="#resume" className="course-addon">
        <span aria-hidden="true">+</span> {t.courses.addon}
      </a>

      <div className="course-actions">
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => onViewSyllabus(course.id)}>
          {t.courses.viewSyllabus}
        </button>
        <button type="button" className="btn btn-primary btn-sm" onClick={() => onEnroll(course.id)}>
          {t.courses.bookDemo}
        </button>
      </div>
    </article>
  );
}

export default function Courses({ courses, onViewSyllabus, onEnroll }) {
  const [filter, setFilter] = useState("all");
  const { t } = useLang();
  const c = t.courses;

  const filtered =
    courses && (filter === "all" ? courses : courses.filter((c) => c.category === filter));

  const pills = [
    { value: "all", label: c.filters.all(courses?.length ?? 4) },
    ...FILTERS.map((value) => ({ value, label: c.filters[value] })),
  ];

  return (
    <section className="section" id="courses">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">{c.eyebrow}</span>
            <h2>{c.title}</h2>
            <p className="section-desc">{c.desc}</p>
          </div>

          <div className="filter-bar" role="tablist" aria-label={c.filterAria}>
            {pills.map((pill) => (
              <button
                key={pill.value}
                className={`filter-pill${filter === pill.value ? " active" : ""}`}
                onClick={() => setFilter(pill.value)}
              >
                {pill.label}
              </button>
            ))}
          </div>
        </div>

        <div className="courses-grid">
          {!courses ? (
            <p className="courses-status">{c.loading}</p>
          ) : !filtered.length ? (
            <p className="courses-status">{c.empty}</p>
          ) : (
            filtered.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                onViewSyllabus={onViewSyllabus}
                onEnroll={onEnroll}
              />
            ))
          )}
        </div>
      </div>
    </section>
  );
}
