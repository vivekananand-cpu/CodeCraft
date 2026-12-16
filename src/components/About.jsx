import { useLang } from "../i18n/LanguageContext";

// name/role are the English defaults; the displayed text comes from about.mentors in i18n.
const MENTORS = [
  {
    name: "Vivek Thorat",
    role: "Software Engineer & Coding Mentor",
    photo: "/vivek.jpeg",
    tags: ["DSA", "Python", "JavaScript", "React.js", "Node.js"],
    // Contact links render only when filled in.
    linkedin: "https://www.linkedin.com/in/vivek-thorat-276562200/", // e.g. "https://www.linkedin.com/in/your-handle"
    email: "thoratvivek2002@gmail.com",
    phone: "+91 87886 37472",
  },
  {
    name: "Atharva Shinde",
    role: "Coding Mentor",
    photo: "/atharva.jpeg",
    tags: ["Java", "SQL", "Hibernate", "HTML", "CSS"],
    linkedin: "",
    email: "",
    phone: "",
  },
];

const ICONS = {
  linkedin: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  ),
  email: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 6L2 7" />
    </svg>
  ),
  phone: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  ),
};

function contactLinks(m, name, text) {
  const links = [];
  if (m.linkedin) {
    links.push({ key: "linkedin", href: m.linkedin, label: text.linkedin(name), external: true });
  }
  if (m.email) {
    links.push({ key: "email", href: `mailto:${m.email}`, label: text.email(name, m.email) });
  }
  if (m.phone) {
    links.push({ key: "phone", href: `tel:${m.phone.replace(/[^\d+]/g, "")}`, label: text.phone(name, m.phone) });
  }
  return links;
}

function initials(name) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function About() {
  const { t } = useLang();
  const a = t.about;

  return (
    <section className="section" id="about">
      <div className="container about-grid">
        <div className="mentor-card-wrap">
          {MENTORS.map((m) => {
            const name = a.mentors[m.name]?.name ?? m.name;
            const role = a.mentors[m.name]?.role ?? m.role;
            const links = contactLinks(m, name, a.contact);
            return (
              <div className="mentor-card mentor-card--compact" key={m.name}>
                {m.photo ? (
                  <img src={m.photo} alt={name} className="mentor-photo" />
                ) : (
                  <div className="mentor-photo mentor-photo--monogram" aria-hidden="true">
                    {initials(m.name)}
                  </div>
                )}

                <div className="mentor-card-body">
                  <h3>{name}</h3>
                  <p className="mentor-role">{role}</p>

                  <div className="mentor-tags">
                    {m.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  {links.length > 0 && (
                    <div className="mentor-contact">
                      {links.map((l) => (
                        <a
                          key={l.key}
                          href={l.href}
                          className="mentor-contact-link"
                          aria-label={l.label}
                          title={l.label}
                          {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        >
                          {ICONS[l.key]}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          <div className="mentor-card">
            <div className="mentor-card-body">
              <ul className="mentor-facts mentor-facts--standalone">
                {a.facts.map((f) => (
                  <li key={f.k}>
                    <span className="fact-k">{f.k}</span>
                    <span className="fact-v">{f.v}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="about-copy">
          <span className="eyebrow">{a.eyebrow}</span>
          <h2>{a.title}</h2>
          <p className="about-lead">{a.lead}</p>
          <p className="about-body">{a.body}</p>

          <div className="pillars-grid">
            {a.pillars.map((p, i) => (
              <div className="pillar-card" key={p.title}>
                <span className="pillar-num">{String(i + 1).padStart(2, "0")}</span>
                <h4>{p.title}</h4>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
