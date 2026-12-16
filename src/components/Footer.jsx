import { BrandText, FooterBrandMark } from "./BrandMark";
import { useLang } from "../i18n/LanguageContext";

const COURSE_IDS = ["dsa", "python", "fullstack", "java"];
const EXPLORE_IDS = ["track-finder", "about", "how-it-works", "resume", "enroll"];

function scrollToTop(e) {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
  history.replaceState(null, "", window.location.pathname + window.location.search);
}

export default function Footer({ onOpenCourse }) {
  const { t } = useLang();
  const f = t.footer;
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a href="#top" className="brand" onClick={scrollToTop}>
            <FooterBrandMark />
            <BrandText />
          </a>
          <p>{f.tagline}</p>
        </div>

        <div className="footer-links">
          <div>
            <h5>{f.coursesHead}</h5>
            {COURSE_IDS.map((id) => (
              <a key={id} href="#courses" onClick={() => onOpenCourse(id)}>
                {f.courses[id]}
              </a>
            ))}
          </div>
          <div>
            <h5>{f.exploreHead}</h5>
            {EXPLORE_IDS.map((id) => (
              <a key={id} href={`#${id}`}>
                {f.explore[id]}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>{f.copyright(new Date().getFullYear())}</span>
        <a href="#top" className="back-top" onClick={scrollToTop}>{f.backTop}</a>
      </div>
    </footer>
  );
}
