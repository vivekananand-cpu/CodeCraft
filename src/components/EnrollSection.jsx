import { useEffect, useRef, useState } from "react";
import { useLang } from "../i18n/LanguageContext";

// English values are what get saved to Firestore; labels come from enroll.formats in i18n.
const FORMATS = ["Weekday Batch", "Weekend Batch", "Open to either"];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_ALLOWED_REGEX = /^[+\d\s().-]+$/;
const NO_ERRORS = { name: "", email: "", phone: "" };

// Returns error keys (see enroll.errors in i18n), so messages follow the language.
function validate({ name, email, phone }) {
  const errors = { ...NO_ERRORS };
  const digitsOnly = phone.replace(/\D/g, "");

  if (!name) errors.name = "nameRequired";
  else if (name.length < 2) errors.name = "nameShort";

  if (!email) errors.email = "emailRequired";
  else if (!EMAIL_REGEX.test(email)) errors.email = "emailInvalid";

  if (!phone) errors.phone = "phoneRequired";
  else if (!PHONE_ALLOWED_REGEX.test(phone) || digitsOnly.length < 7 || digitsOnly.length > 15)
    errors.phone = "phoneInvalid";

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
  const { t } = useLang();
  const e = t.enroll;
  const optionValues = courseOptions.map((o) => o.value);
  const courseLabel = (value) => courseOptions.find((o) => o.value === value)?.label ?? value;

  const emptyForm = () => ({
    name: "",
    email: "",
    phone: "",
    course: optionValues[0] ?? "",
    format: FORMATS[0],
    goal: "",
  });

  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState(NO_ERRORS);
  const [formError, setFormError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(null);

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const phoneRef = useRef(null);

  // Keep the selected course valid when the course list loads from Firestore.
  useEffect(() => {
    const values = courseOptions.map((o) => o.value);
    setForm((f) => (values.includes(f.course) ? f : { ...f, course: values[0] ?? "" }));
  }, [courseOptions]);

  // "Book Demo" buttons elsewhere on the page preselect a course and focus the form.
  useEffect(() => {
    if (!enrollRequest) return;
    setSuccess(null);
    if (optionValues.includes(enrollRequest.title)) {
      setForm((f) => ({ ...f, course: enrollRequest.title }));
    }
    const t = setTimeout(() => nameRef.current?.focus(), 450);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enrollRequest]);

  const update = (key) => (ev) => {
    const value = ev.target.value;
    setForm((f) => ({ ...f, [key]: value }));
    if (key in NO_ERRORS) {
      setErrors((errs) => ({ ...errs, [key]: "" }));
      setFormError(false);
    }
  };

  const resetForm = () => {
    setForm(emptyForm());
    setErrors(NO_ERRORS);
    setFormError(false);
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    setFormError(false);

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
      showToast(e.toastFix, true);
      return;
    }

    setSubmitting(true);
    try {
      const { registerStudent } = await import("../firebase");
      const refId = await registerStudent(payload);
      resetForm();
      setSuccess({ ...payload, refId });
      showToast(e.toastSuccess);
    } catch (error) {
      console.error("Error adding registration:", error);
      setFormError(true);
      showToast(e.toastFail, true);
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
            <span className="eyebrow">{e.eyebrow}</span>
            <h2>{e.title}</h2>
            <p className="section-desc">{e.desc}</p>

            <ul className="demo-perks">
              {e.perks.map((perk) => (
                <li key={perk}>
                  <span className="check-icon">✓</span>
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
          </div>

          {success ? (
            <div className="form-success" role="status" aria-live="polite">
              <div className="success-badge">{e.successBadge}</div>
              <h3>{e.successTitle(success.name)}</h3>
              <p>
                {e.successBody(
                  courseLabel(success.classId),
                  e.formats[success.format] ?? success.format,
                  success.email,
                  success.phone
                )}
              </p>
              <div className="confirm-meta">
                {e.refId} {success.refId}
              </div>
              <div className="success-actions">
                <button type="button" className="btn btn-primary" onClick={bookAnother}>
                  {e.bookAnother}
                </button>
                <a href="#courses" className="btn btn-ghost">{e.explore}</a>
              </div>
            </div>
          ) : (
            <form className="enroll-form" noValidate onSubmit={handleSubmit}>
              <Field
                id="studentName"
                label={e.labels.name}
                type="text"
                placeholder={e.placeholders.name}
                autoComplete="name"
                value={form.name}
                onChange={update("name")}
                error={errors.name && e.errors[errors.name]}
                inputRef={nameRef}
              />

              <div className="form-row">
                <Field
                  id="studentEmail"
                  label={e.labels.email}
                  type="email"
                  placeholder="you@email.com"
                  autoComplete="email"
                  value={form.email}
                  onChange={update("email")}
                  error={errors.email && e.errors[errors.email]}
                  inputRef={emailRef}
                />
                <Field
                  id="studentPhone"
                  label={e.labels.phone}
                  type="tel"
                  placeholder="+91 98765 43210"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={update("phone")}
                  error={errors.phone && e.errors[errors.phone]}
                  inputRef={phoneRef}
                />
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="courseSelect">{e.labels.course}</label>
                  <select id="courseSelect" name="courseSelect" value={form.course} onChange={update("course")}>
                    {courseOptions.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-field">
                  <label htmlFor="formatSelect">{e.labels.format}</label>
                  <select id="formatSelect" name="formatSelect" value={form.format} onChange={update("format")}>
                    {FORMATS.map((f) => (
                      <option key={f} value={f}>
                        {e.formats[f]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="studentGoal">{e.labels.goal}</label>
                <textarea
                  id="studentGoal"
                  name="studentGoal"
                  rows="3"
                  placeholder={e.placeholders.goal}
                  value={form.goal}
                  onChange={update("goal")}
                />
              </div>

              <div className="form-alert error" role="alert" hidden={!formError}>
                {formError && e.formError}
              </div>

              <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={submitting}>
                {submitting ? e.submitting : e.submit}
              </button>
              <p className="form-note">{e.note}</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
