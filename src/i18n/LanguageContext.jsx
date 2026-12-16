import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import en from "./en";
import mr from "./mr";
import { MR_COURSES } from "./courses.mr";

const DICTS = { en, mr };
const COURSE_OVERLAYS = { mr: MR_COURSES };
export const LANG_STORAGE_KEY = "codecraft-lang";

function initialLang() {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved in DICTS) return saved;
  } catch {
    // Storage blocked: fall through to the browser language.
  }
  return navigator.language?.toLowerCase().startsWith("mr") ? "mr" : "en";
}

const LanguageContext = createContext({ lang: "en", t: en, toggleLang: () => {} });

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = DICTS[lang].meta.title;
  }, [lang]);

  const toggleLang = useCallback(() => {
    setLang((current) => {
      const next = current === "en" ? "mr" : "en";
      try {
        localStorage.setItem(LANG_STORAGE_KEY, next);
      } catch {
        // Not saved; the choice still applies for this visit.
      }
      return next;
    });
  }, []);

  const value = useMemo(() => ({ lang, t: DICTS[lang], toggleLang }), [lang, toggleLang]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  return useContext(LanguageContext);
}

/**
 * Return the course with its text in `lang`. Fields without a translation stay English.
 * `weeks` and `classesPerWeek` are always read from the English text, so fee maths
 * does not depend on how a translation phrases "3 Live Classes / Week".
 */
export function localizeCourse(course, lang) {
  const weeks = parseInt(course.duration, 10);
  const classesPerWeek = parseInt(course.schedule, 10);
  const base = { ...course, weeks: weeks > 0 ? weeks : null, classesPerWeek: classesPerWeek > 0 ? classesPerWeek : null };

  const tr = COURSE_OVERLAYS[lang]?.[course.id];
  if (!tr) return base;

  const { syllabus, ...fields } = tr;
  return {
    ...base,
    ...fields,
    syllabus: course.syllabus.map((mod, i) => ({ ...mod, ...(syllabus?.[i] ?? {}) })),
  };
}
