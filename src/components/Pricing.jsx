import { PRICING, SITE_CONFIG } from "../data/courses";

const inr = (n) => `₹${n.toLocaleString("en-IN")}`;
const hrs = (n) => `${n} ${n === 1 ? "hr" : "hrs"}`;

const INCLUDED = [
  `Live ${hrs(PRICING.classHours)} interactive classes`,
  "HD recordings of every session",
  "Doubt support on WhatsApp / Discord",
  "Code review on every project",
  "Free resume building add-on",
];

// "10 Weeks" + "3 Live Classes / Week" -> 30 class-hours. Null if either can't be read.
function totalLiveHours(course) {
  const weeks = parseInt(course.duration, 10);
  const perWeek = parseInt(course.schedule, 10);
  return weeks > 0 && perWeek > 0 ? weeks * perWeek * PRICING.classHours : null;
}

function PriceCard({ course, price, featured, onEnroll }) {
  const instalment =
    price >= PRICING.instalmentsFrom ? Math.ceil(price / PRICING.instalmentCount) : null;

  const totalHours = totalLiveHours(course);

  return (
    <article
      className={`price-card${featured ? " featured" : ""}`}
      style={{ "--course-accent": course.accent, "--course-soft": course.accentSoft }}
    >
      {featured && <span className="price-flag">Most Popular</span>}
      <div className="price-head">
        <span className="course-badge-icon">{course.iconLabel}</span>
        <h3>{course.title}</h3>
      </div>

      <ul className="price-facts">
        <li>~{course.duration}</li>
        <li>
          {course.schedule} · {hrs(PRICING.classHours)} each
        </li>
        {totalHours && (
          <li>
            <span>
              <strong>~{hrs(totalHours)}</strong> of live classes
            </span>
          </li>
        )}
      </ul>

      <div className="price-amount">
        <strong>{inr(price)}</strong>
        <span>one-time fee</span>
      </div>
      <p className="price-instalment">
        {instalment
          ? `or ${PRICING.instalmentCount} monthly payments of ${inr(instalment)}`
          : " "}
      </p>

      <button type="button" className="btn btn-primary btn-block" onClick={() => onEnroll(course.title)}>
        Book Free Demo
      </button>
    </article>
  );
}

export default function Pricing({ courses, onEnroll }) {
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
          <span className="eyebrow">SIMPLE, STUDENT-FRIENDLY PRICING</span>
          <h2>Course Fees</h2>
          <p className="section-desc">
            One fee covers the whole course. You don’t pay anything until after your free demo call,
            once you’re sure the course is right for you.
          </p>
        </div>

        {courses === null ? (
          <p className="courses-status">Loading fees…</p>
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

        <p className="price-note">{SITE_CONFIG.durationNote}</p>

        <div className="price-footer">
          {showBundle && (
            <div className="price-bundle">
              <div>
                <span className="eyebrow">BUNDLE &amp; SAVE</span>
                <h3>
                  {bundle.title} · <span>{inr(bundle.batch)}</span>
                </h3>
                <p>
                  {bundleCourses.map((c) => c.title).join(" + ")}. Save {inr(bundleFull - bundle.batch)}{" "}
                  compared with buying them separately.
                </p>
              </div>
              <a href="#enroll" className="btn btn-ghost">
                Ask About the Combo
              </a>
            </div>
          )}

          <ul className="price-included" aria-label="Included with every course">
            {INCLUDED.map((item) => (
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
