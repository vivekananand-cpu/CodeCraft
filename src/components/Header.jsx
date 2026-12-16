import { useEffect, useRef, useState } from "react";
import { BrandMark, BrandText } from "./BrandMark";

const NAV_LINKS = [
  { href: "#courses", label: "Courses" },
  { href: "#track-finder", label: "Find Your Track" },
  { href: "#about", label: "Mentors" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#resume", label: "Resume" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

function useTheme() {
  const [theme, setTheme] = useState(
    () => document.documentElement.getAttribute("data-theme") || "dark"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("codecraft-theme", next);
  };

  return toggle;
}

export default function Header() {
  const toggleTheme = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuBtnRef = useRef(null);
  const mobileNavRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;
    const close = () => setMenuOpen(false);
    const onClick = (e) => {
      if (!mobileNavRef.current?.contains(e.target) && !menuBtnRef.current?.contains(e.target)) close();
    };
    const onKey = (e) => e.key === "Escape" && close();
    const onResize = () => window.innerWidth > 960 && close();

    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header" id="top">
      <div className="container header-inner">
        <a
          href="#top"
          className="brand"
          aria-label="CodeCraft by Vivek Home"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
            history.replaceState(null, "", window.location.pathname + window.location.search);
          }}
        >
          <BrandMark />
          <BrandText />
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="icon-btn"
            aria-label="Toggle light or dark theme"
            title="Switch theme"
            onClick={toggleTheme}
          >
            <svg className="icon-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="4"></circle>
              <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
            </svg>
            <svg className="icon-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
            </svg>
          </button>
          <a href="#enroll" className="btn btn-primary btn-sm">Book Free Demo</a>
          <button
            ref={menuBtnRef}
            className="icon-btn mobile-menu-btn"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
              strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>

      <div className="mobile-nav" ref={mobileNavRef} hidden={!menuOpen}>
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href} onClick={closeMenu}>
            {link.label}
          </a>
        ))}
        <a href="#enroll" className="btn btn-primary" onClick={closeMenu}>
          Book Free Demo
        </a>
      </div>
    </header>
  );
}
