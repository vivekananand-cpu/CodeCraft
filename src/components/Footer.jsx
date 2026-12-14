import { BrandText, FooterBrandMark } from "./BrandMark";

const COURSE_LINKS = [
  { id: "dsa", label: "Interview-Ready DSA" },
  { id: "python", label: "Python" },
  { id: "fullstack", label: "Full-Stack Web Development" },
  { id: "java", label: "Java & Hibernate" },
];

const EXPLORE_LINKS = [
  { href: "#track-finder", label: "Track Finder" },
  { href: "#about", label: "Mentors" },
  { href: "#how-it-works", label: "How Classes Work" },
  { href: "#resume", label: "Free Resume Add-On" },
  { href: "#enroll", label: "Book Free Demo" },
];

function scrollToTop(e) {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
  history.replaceState(null, "", window.location.pathname + window.location.search);
}

export default function Footer({ onOpenCourse }) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a href="#top" className="brand" onClick={scrollToTop}>
            <FooterBrandMark />
            <BrandText />
          </a>
          <p>Live, project-driven coding mentorship in DSA, Python, Full-Stack Web Development &amp; Java.</p>
        </div>

        <div className="footer-links">
          <div>
            <h5>Courses</h5>
            {COURSE_LINKS.map((c) => (
              <a key={c.id} href="#courses" onClick={() => onOpenCourse(c.id)}>
                {c.label}
              </a>
            ))}
          </div>
          <div>
            <h5>Explore</h5>
            {EXPLORE_LINKS.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} CodeCraft by Vivek. Built with care for future engineers.</span>
        <a href="#top" className="back-top" onClick={scrollToTop}>Back to top ↑</a>
      </div>
    </footer>
  );
}
