import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { COURSES } from "./data/courses";
import { EXTRA_COURSE_OPTIONS, normalizeCourses } from "./lib/courses";
import BackgroundAmbient from "./components/BackgroundAmbient";
import Header from "./components/Header";
import Hero from "./components/Hero";
import StackStrip from "./components/StackStrip";
import Courses from "./components/Courses";
import TrackFinder from "./components/TrackFinder";
import About from "./components/About";
import HowItWorks from "./components/HowItWorks";
import ResumeGuide from "./components/ResumeGuide";
import Pricing from "./components/Pricing";
import EnrollSection from "./components/EnrollSection";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import SyllabusDrawer from "./components/SyllabusDrawer";
import Toast from "./components/Toast";
import WhatsAppButton from "./components/WhatsAppButton";
import NotFound from "./components/NotFound";

const FALLBACK_DELAY_MS = 8000;

export default function App() {
  const path = window.location.pathname;
  if (path !== "/" && path !== "/index.html") {
    return <NotFound />;
  }
  return <HomePage />;
}

function useToast() {
  const [toast, setToast] = useState({ text: "", isError: false, visible: false });
  const timerRef = useRef(null);

  const showToast = useCallback((text, isError = false) => {
    clearTimeout(timerRef.current);
    setToast({ text, isError, visible: true });
    timerRef.current = setTimeout(() => setToast((t) => ({ ...t, visible: false })), 4500);
  }, []);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  return [toast, showToast];
}

function HomePage() {
  // null = still loading. Courses come from Firestore; courses.js is the offline fallback.
  const [courses, setCourses] = useState(null);
  const [drawerCourseId, setDrawerCourseId] = useState(null);
  const [enrollRequest, setEnrollRequest] = useState(null);
  const [toast, showToast] = useToast();

  useEffect(() => {
    let cancelled = false;
    let loaded = false;

    // Safety net: if Firestore hangs (offline, blocked), show local data.
    const fallbackTimer = setTimeout(() => {
      if (!cancelled && !loaded) setCourses(normalizeCourses(COURSES));
    }, FALLBACK_DELAY_MS);

    import("./firebase")
      .then((m) => m.loadCourses())
      .catch(() => COURSES)
      .then((list) => {
        loaded = true;
        clearTimeout(fallbackTimer);
        if (!cancelled) setCourses(normalizeCourses(list));
      });

    return () => {
      cancelled = true;
      clearTimeout(fallbackTimer);
    };
  }, []);

  const courseOptions = useMemo(() => {
    const source = courses ?? normalizeCourses(COURSES);
    return [...source.map((c) => c.title), ...EXTRA_COURSE_OPTIONS];
  }, [courses]);

  const drawerCourse = courses?.find((c) => c.id === drawerCourseId) ?? null;

  const openSyllabus = useCallback(
    (courseId) => {
      if (courses?.some((c) => c.id === courseId)) setDrawerCourseId(courseId);
    },
    [courses]
  );

  const closeSyllabus = useCallback(() => setDrawerCourseId(null), []);

  const jumpToEnroll = useCallback((courseTitle) => {
    setDrawerCourseId(null);
    setEnrollRequest({ title: courseTitle, nonce: Date.now() });
    document.getElementById("enroll")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <>
      <BackgroundAmbient />
      <Header />

      <main>
        <Hero />
        <StackStrip onOpenCourse={openSyllabus} />
        <Courses courses={courses} onViewSyllabus={openSyllabus} onEnroll={jumpToEnroll} />
        <TrackFinder onViewSyllabus={openSyllabus} onEnroll={jumpToEnroll} />
        <About />
        <HowItWorks />
        <ResumeGuide />
        <Pricing courses={courses} onEnroll={jumpToEnroll} />
        <EnrollSection
          courseOptions={courseOptions}
          enrollRequest={enrollRequest}
          showToast={showToast}
        />
        <Faq />
      </main>

      <Footer onOpenCourse={openSyllabus} />

      <SyllabusDrawer course={drawerCourse} onClose={closeSyllabus} onEnroll={jumpToEnroll} />
      <WhatsAppButton />
      <Toast {...toast} />
    </>
  );
}
