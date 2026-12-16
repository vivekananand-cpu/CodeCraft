import { useEffect, useRef, useState } from "react";
import { BrandMark, BrandText } from "./BrandMark";
import { useLang } from "../i18n/LanguageContext";

const NAV_IDS = ["courses", "track-finder", "about", "how-it-works", "resume", "pricing", "faq"];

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
  const { t, toggleLang } = useLang();
  const navLinks = NAV_IDS.map((id) => ({ href: `#${id}`, label: t.header.nav[id] }));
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
          aria-label={t.header.brandAria}
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
            history.replaceState(null, "", window.location.pathname + window.location.search);
          }}
        >
          <BrandMark />
          <BrandText />
        </a>

        <nav className="nav-links" aria-label={t.header.navAria}>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="lang-btn"
            aria-label={t.lang.switchAria}
            title={t.lang.switchAria}
            onClick={toggleLang}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
            <span>{t.lang.switchTo}</span>
          </button>
          <button
            className="icon-btn"
            aria-label={t.header.themeAria}
            title={t.header.themeTitle}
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
          <a href="#enroll" className="btn btn-primary btn-sm">{t.header.bookDemo}</a>
          <button
            ref={menuBtnRef}
            className="icon-btn mobile-menu-btn"
            aria-label={t.header.openMenu}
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
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={closeMenu}>
            {link.label}
          </a>
        ))}
        <a href="#enroll" className="btn btn-primary" onClick={closeMenu}>
          {t.header.bookDemo}
        </a>
      </div>
    </header>
  );
}
