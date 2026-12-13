import { useEffect, useRef, useState } from "react";

const FORMATS = [
  "Small Live Batch (3–6 students)",
  "1-on-1 Personal Mentorship",
  "Open to either",
];

const PERKS = [
  "Live mini coding lesson in your chosen language",
  "1-on-1 or small batch options (weekdays & weekends)",
  "Personalized syllabus roadmap — zero obligation",
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_ALLOWED_REGEX = /^[+\d\s().-]+$/;
const NO_ERRORS = { name: "", email: "", phone: "" };

function validate({ name, email, phone }) {
  const errors = { ...NO_ERRORS };
  const digitsOnly = phone.replace(/\D/g, "");

  if (!name) errors.name = "Please enter your name.";
  else if (name.length < 2) errors.name = "Name must be at least 2 characters.";

  if (!email) errors.email = "Please enter your email address.";
  else if (!EMAIL_REGEX.test(email)) errors.email = "Please enter a valid email (e.g., name@example.com).";

  if (!phone) errors.phone = "Please enter your phone or WhatsApp number.";
  else if (!PHONE_ALLOWED_REGEX.test(phone) || digitsOnly.length < 7 || digitsOnly.length > 15)
    errors.phone = "Please enter a valid phone number (7–15 digits).";

  return errors;
}

function Field({ id, label, error, inputRef, ...inputProps }) {
  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        name={id}
        ref={inputRef}
        className={error ? "input-error" : undefined}
        aria-invalid={Boolean(error)}
        required
        {...inputProps}
      />
      <span className="field-error" aria-live="polite">{error}</span>
    </div>
  );
}

export default function EnrollSection({ courseOptions, enrollRequest, showToast }) {
  const emptyForm = () => ({
    name: "",
    email: "",
    phone: "",
    course: courseOptions[0] ?? "",
    format: FORMATS[0],
    goal: "",
  });

  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState(NO_ERRORS);
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(null);

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const phoneRef = useRef(null);

  // Keep the selected course valid when the course list loads from Firestore.
  useEffect(() => {
    setForm((f) => (courseOptions.includes(f.course) ? f : { ...f, course: courseOptions[0] ?? "" }));
  }, [courseOptions]);

  // "Book Demo" buttons elsewhere on the page preselect a course and focus the form.
  useEffect(() => {
    if (!enrollRequest) return;
    setSuccess(null);
    if (courseOptions.includes(enrollRequest.title)) {
      setForm((f) => ({ ...f, course: enrollRequest.title }));
    }
    const t = setTimeout(() => nameRef.current?.focus(), 450);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enrollRequest]);

  const update = (key) => (e) => {
    const value = e.target.value;
    setForm((f) => ({ ...f, [key]: value }));
    if (key in NO_ERRORS) {
      setErrors((errs) => ({ ...errs, [key]: "" }));
      setFormError("");
    }
  };

  const resetForm = () => {
    setForm(emptyForm());
    setErrors(NO_ERRORS);
    setFormError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      classId: form.course.trim(),
      format: form.format.trim(),
      goal: form.goal.trim(),
    };

    const nextErrors = validate(payload);
    setErrors(nextErrors);
    const firstInvalid = [
      [nextErrors.name, nameRef],
      [nextErrors.email, emailRef],
      [nextErrors.phone, phoneRef],
    ].find(([msg]) => msg);

    if (firstInvalid) {
      firstInvalid[1].current?.focus();
      showToast("Please fix the highlighted form fields.", true);
      return;
    }

    setSubmitting(true);
    try {
      const { registerStudent } = await import("../firebase");
      const refId = await registerStudent(payload);
      resetForm();
      setSuccess({ ...payload, refId });
      showToast("✓ Registration successful! Your demo request is booked.");
    } catch (error) {
      console.error("Error adding registration:", error);
      setFormError("Could not submit right now. Please check your connection or Firestore rules and try again.");
      showToast("Submission failed. Please try again.", true);
    } finally {
      setSubmitting(false);
    }
  };

  const bookAnother = () => {
    resetForm();
    setSuccess(null);
    setTimeout(() => nameRef.current?.focus(), 0);
  };

  return (
    <section className="section section-alt" id="enroll">
      <div className="container">
        <div className="enroll-card">
          <div className="enroll-info">
            <span className="eyebrow">START WITH ZERO RISK</span>
            <h2>Book Your Free 30-Minute Demo Class</h2>
            <p className="section-desc">
              Tell me what you want to learn and your current level. We’ll schedule a friendly live demo session where
              you’ll experience my teaching style firsthand and leave with a custom learning plan.
            </p>

            <ul className="demo-perks">
              {PERKS.map((perk) => (
                <li key={perk}>
                  <span className="check-icon">✓</span>
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
          </div>

          {success ? (
            <div className="form-success" role="status" aria-live="polite">
              <div className="success-badge">✓ Registration Confirmed!</div>
              <h3>Awesome, {success.name} — your demo is booked!</h3>
              <p>
                Your free 30-minute demo request for "{success.classId}" ({success.format}) has been saved. We'll
                reach out via {success.email} or {success.phone}.
              </p>
              <div className="confirm-meta">Reference ID: {success.refId}</div>
              <div className="success-actions">
                <button type="button" className="btn btn-primary" onClick={bookAnother}>
                  Book Another Demo
                </button>
                <a href="#courses" className="btn btn-ghost">Explore Courses</a>
              </div>
            </div>
          ) : (
            <form className="enroll-form" noValidate onSubmit={handleSubmit}>
              <Field
                id="studentName"
                label="Your Name"
                type="text"
                placeholder="e.g., Ananya Sharma"
                autoComplete="name"
                value={form.name}
                onChange={update("name")}
                error={errors.name}
                inputRef={nameRef}
              />

              <div className="form-row">
                <Field
                  id="studentEmail"
                  label="Email"
                  type="email"
                  placeholder="you@email.com"
                  autoComplete="email"
                  value={form.email}
                  onChange={update("email")}
                  error={errors.email}
                  inputRef={emailRef}
                />
                <Field
                  id="studentPhone"
                  label="Phone Number"
                  type="tel"
                  placeholder="+91 98765 43210"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={update("phone")}
                  error={errors.phone}
                  inputRef={phoneRef}
                />
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="courseSelect">Course Interest</label>
                  <select id="courseSelect" name="courseSelect" value={form.course} onChange={update("course")}>
                    {courseOptions.map((title) => (
                      <option key={title} value={title}>
                        {title}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-field">
                  <label htmlFor="formatSelect">Preferred Format</label>
                  <select id="formatSelect" name="formatSelect" value={form.format} onChange={update("format")}>
                    {FORMATS.map((f) => (
                      <option key={f} value={f}>
                        {f}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="studentGoal">Your Current Level &amp; Goal (Optional)</label>
                <textarea
                  id="studentGoal"
                  name="studentGoal"
                  rows="3"
                  placeholder="e.g., First-year CS student wanting to master DSA, or beginner looking to build React + Node apps..."
                  value={form.goal}
                  onChange={update("goal")}
                />
              </div>

              <div className="form-alert error" role="alert" hidden={!formError}>
                {formError}
              </div>

              <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={submitting}>
                {submitting ? "Submitting Request..." : "Request Free Demo Class"}
              </button>
              <p className="form-note">Instant confirmation — we’ll reach out via email or phone to schedule your slot.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
