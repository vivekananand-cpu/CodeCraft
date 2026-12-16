import { useState } from "react";

const FILTERS = [
  { value: "foundations", label: "Foundations (DSA / Python)" },
  { value: "web", label: "Full-Stack Web" },
  { value: "java", label: "Java Backend" },
];

function CourseCard({ course, onViewSyllabus, onEnroll }) {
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
        <span aria-hidden="true">+</span> Free resume building add-on
      </a>

      <div className="course-actions">
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => onViewSyllabus(course.id)}>
          View Syllabus
        </button>
        <button type="button" className="btn btn-primary btn-sm" onClick={() => onEnroll(course.title)}>
          Book Demo
        </button>
      </div>
    </article>
  );
}

export default function Courses({ courses, onViewSyllabus, onEnroll }) {
  const [filter, setFilter] = useState("all");

  const filtered =
    courses && (filter === "all" ? courses : courses.filter((c) => c.category === filter));

  const pills = [{ value: "all", label: `All Tracks (${courses?.length ?? 4})` }, ...FILTERS];

  return (
    <section className="section" id="courses">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">STRUCTURED CURRICULUM</span>
            <h2>Four Focused Courses. Zero Fluff.</h2>
            <p className="section-desc">
              Whether you’re writing your first loop or shipping full-stack web apps and Java backends, every course is
              built around live problem-solving and real projects.
            </p>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Filter courses by track">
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
            <p className="courses-status">Loading courses…</p>
          ) : !filtered.length ? (
            <p className="courses-status">No courses in this track yet.</p>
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
