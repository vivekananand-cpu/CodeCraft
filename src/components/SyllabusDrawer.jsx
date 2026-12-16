import { useEffect, useRef } from "react";
import { SITE_CONFIG } from "../data/courses";

export default function SyllabusDrawer({ course, onClose, onEnroll }) {
  const closeBtnRef = useRef(null);
  const isOpen = Boolean(course);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  return (
    <>
      <div className="drawer-backdrop" hidden={!isOpen} onClick={onClose}></div>
      <aside
        className="syllabus-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawerTitle"
        hidden={!isOpen}
      >
        <div className="drawer-header">
          <div>
            <span className="drawer-eyebrow">{course ? `${course.level} · ~${course.duration}` : ""}</span>
            <h3 id="drawerTitle">{course?.title ?? "Course Syllabus"}</h3>
          </div>
          <button className="icon-btn" ref={closeBtnRef} aria-label="Close syllabus drawer" onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
              strokeLinecap="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="drawer-body">
          {course && (
            <>
              <p className="drawer-summary">{course.summary}</p>

              <div className="drawer-stats">
                <span>~{course.duration}</span>
                <span>{course.schedule}</span>
                <span>{course.projectsCount}</span>
              </div>

              <div>
                <div className="drawer-section-title">WEEK-BY-WEEK SYLLABUS</div>
                <p className="drawer-note">{SITE_CONFIG.durationNote}</p>
                <div className="module-list">
                  {course.syllabus.map((mod) => (
                    <div className="module-item" key={mod.week + mod.title}>
                      <span className="module-week">{mod.week}</span>
                      <h4>{mod.title}</h4>
                      <p>{mod.topics}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="drawer-section-title">CAPSTONE PROJECTS YOU WILL BUILD</div>
                <ul className="project-pills">
                  {course.projects.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>

        <div className="drawer-footer">
          <button className="btn btn-primary btn-block" onClick={() => course && onEnroll(course.title)}>
            Book Free Demo for This Course
          </button>
        </div>
      </aside>
    </>
  );
}
