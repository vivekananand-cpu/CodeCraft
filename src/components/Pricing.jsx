import { PRICING } from "../data/courses";
import { useLang } from "../i18n/LanguageContext";

const inr = (n) => `₹${n.toLocaleString("en-IN")}`;

// 10 weeks × 3 classes a week -> 30 class-hours (read from the English text by localizeCourse).
function totalLiveHours(course) {
  return course.weeks && course.classesPerWeek ? course.weeks * course.classesPerWeek * PRICING.classHours : null;
}

function PriceCard({ course, price, featured, onEnroll }) {
  const { t } = useLang();
  const p = t.pricing;
  const instalment =
    price >= PRICING.instalmentsFrom ? Math.ceil(price / PRICING.instalmentCount) : null;

  const totalHours = totalLiveHours(course);

  return (
    <article
      className={`price-card${featured ? " featured" : ""}`}
      style={{ "--course-accent": course.accent, "--course-soft": course.accentSoft }}
    >
      {featured && <span className="price-flag">{p.mostPopular}</span>}
      <div className="price-head">
        <span className="course-badge-icon">{course.iconLabel}</span>
        <h3>{course.title}</h3>
      </div>

      <ul className="price-facts">
        <li>~{course.duration}</li>
        <li>
          {course.schedule} · {p.each(p.hrs(PRICING.classHours))}
        </li>
        {totalHours && (
          <li>
            <span>{p.liveTotal(p.hrs(totalHours))}</span>
          </li>
        )}
      </ul>

      <div className="price-amount">
        <strong>{inr(price)}</strong>
        <span>{p.oneTime}</span>
      </div>
      <p className="price-instalment">
        {instalment
          ? p.instalment(PRICING.instalmentCount, inr(instalment))
          : " "}
      </p>

      <button type="button" className="btn btn-primary btn-block" onClick={() => onEnroll(course.id)}>
        {p.bookDemo}
      </button>
    </article>
  );
}

export default function Pricing({ courses, onEnroll }) {
  const { t } = useLang();
  const p = t.pricing;
  const bundle = PRICING.bundle;
  const bundleCourses = bundle?.courseIds.map((id) => courses?.find((c) => c.id === id)) ?? [];
  const bundleFull = bundle?.courseIds.reduce(
    (sum, id) => sum + (PRICING.plans.find((p) => p.courseId === id)?.batch ?? 0),
    0
  );
  const showBundle = bundle && bundleCourses.every(Boolean);

  const cards = PRICING.plans
    .map((plan) => ({ plan, course: courses?.find((c) => c.id === plan.courseId) }))
    .filter(({ course }) => course);

  return (
    <section className="section" id="pricing">
      <div className="container">
        <div className="section-head centered">
          <span className="eyebrow">{p.eyebrow}</span>
          <h2>{p.title}</h2>
          <p className="section-desc">{p.desc}</p>
        </div>

        {courses === null ? (
          <p className="courses-status">{p.loading}</p>
        ) : (
          <div className="price-grid">
            {cards.map(({ plan, course }) => (
              <PriceCard
                key={plan.courseId}
                course={course}
                price={plan.batch}
                featured={plan.featured}
                onEnroll={onEnroll}
              />
            ))}
          </div>
        )}

        <p className="price-note">{t.durationNote}</p>

        <div className="price-footer">
          {showBundle && (
            <div className="price-bundle">
              <div>
                <span className="eyebrow">{p.bundleEyebrow}</span>
                <h3>
                  {p.bundleTitle ?? bundle.title} · <span>{inr(bundle.batch)}</span>
                </h3>
                <p>{p.bundleSave(bundleCourses.map((c) => c.title).join(" + "), inr(bundleFull - bundle.batch))}</p>
              </div>
              <a href="#enroll" className="btn btn-ghost">
                {p.askCombo}
              </a>
            </div>
          )}

          <ul className="price-included" aria-label={p.includedAria}>
            {p.included(p.hrs(PRICING.classHours)).map((item) => (
              <li key={item}>
                <span className="resume-step-check" aria-hidden="true">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
