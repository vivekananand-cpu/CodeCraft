import { BrandText, FooterBrandMark } from "./BrandMark";

const COURSE_LINKS = [
  { id: "dsa", label: "DSA Mastery" },
  { id: "python", label: "Python" },
  { id: "javascript", label: "JavaScript" },
  { id: "react", label: "React.js" },
  { id: "nodejs", label: "Node.js" },
];

const EXPLORE_LINKS = [
  { href: "#track-finder", label: "Track Finder" },
  { href: "#about", label: "About Vivek" },
  { href: "#how-it-works", label: "How Classes Work" },
  { href: "#enroll", label: "Book Free Demo" },
];

export default function Footer({ onOpenCourse }) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a href="#top" className="brand">
            <FooterBrandMark />
            <BrandText />
          </a>
          <p>Live, project-driven coding mentorship in DSA, Python, JavaScript, React.js &amp; Node.js.</p>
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
        <a href="#top" className="back-top">Back to top ↑</a>
      </div>
    </footer>
  );
}
