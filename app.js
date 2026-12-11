(() => {
  "use strict";

  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");

  // ----------------------------------------------------------
  // 1. Theme & Mobile Navigation
  // ----------------------------------------------------------
  const savedTheme = localStorage.getItem("codecraft-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }

  themeToggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("codecraft-theme", next);
  });

  mobileMenuBtn?.addEventListener("click", () => {
    const isHidden = mobileNav.hasAttribute("hidden");
    if (isHidden) {
      mobileNav.removeAttribute("hidden");
      mobileMenuBtn.setAttribute("aria-expanded", "true");
    } else {
      mobileNav.setAttribute("hidden", "");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    }
  });

  mobileNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.setAttribute("hidden", "");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    });
  });

  // ----------------------------------------------------------
  // 2. Interactive Code Playground
  // ----------------------------------------------------------
  const studioTabs = document.querySelectorAll(".studio-tab");
  const filenameEl = document.getElementById("playgroundFilename");
  const badgeEl = document.getElementById("playgroundBadge");
  const codeEl = document.getElementById("playgroundCode");
  const runBtn = document.getElementById("runCodeBtn");
  const copyCodeBtn = document.getElementById("copyCodeBtn");
  const terminalOutput = document.getElementById("terminalOutput");
  const terminalStatus = document.getElementById("terminalStatus");

  let activeLang = "cpp";
  let runTimers = [];

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  // Single-pass tokenizer so HTML tags never collide with keywords
  function highlightCode(raw) {
    const tokenPattern =
      /(\/\/[^\n]*|#include\s*<[^>]+>|#[^\n]*|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`|'(?:\\.|[^'\\])*'|\b(?:const|let|var|function|async|await|return|import|from|export|default|class|def|for|if|else|auto|int|void|std|true|false)\b|\b\d+(?:\.\d+)?\b)/g;

    let result = "";
    let lastIndex = 0;

    raw.replace(tokenPattern, (match, _g, offset) => {
      result += escapeHtml(raw.slice(lastIndex, offset));

      if (match.startsWith("//") || (match.startsWith("#") && !match.startsWith("#include"))) {
        result += `<span class="tok-cmt">${escapeHtml(match)}</span>`;
      } else if (match.startsWith('"') || match.startsWith("'") || match.startsWith("`") || match.startsWith("#include")) {
        result += `<span class="tok-str">${escapeHtml(match)}</span>`;
      } else if (/^\d/.test(match)) {
        result += `<span class="tok-num">${escapeHtml(match)}</span>`;
      } else {
        result += `<span class="tok-kw">${escapeHtml(match)}</span>`;
      }

      lastIndex = offset + match.length;
      return match;
    });

    result += escapeHtml(raw.slice(lastIndex));
    return result;
  }

  function clearRunTimers() {
    runTimers.forEach((id) => clearTimeout(id));
    runTimers = [];
  }

  function runSnippet(langKey) {
    const snippet = PLAYGROUND_SNIPPETS[langKey];
    if (!snippet) return;

    clearRunTimers();
    terminalOutput.innerHTML = "";
    terminalStatus.textContent = "Running...";

    snippet.output.forEach((line, idx) => {
      const timer = setTimeout(() => {
        const div = document.createElement("div");
        div.className = "term-line";
        if (line.startsWith("$")) div.classList.add("cmd");
        if (line.startsWith("✓")) div.classList.add("ok");
        div.textContent = line;
        terminalOutput.appendChild(div);

        if (idx === snippet.output.length - 1) {
          terminalStatus.textContent = "Executed • 0 errors";
        }
      }, idx * 180);

      runTimers.push(timer);
    });
  }

  function loadPlayground(langKey, autoRun = false) {
    const snippet = PLAYGROUND_SNIPPETS[langKey];
    if (!snippet) return;

    activeLang = langKey;
    studioTabs.forEach((tab) => {
      const isSelected = tab.dataset.lang === langKey;
      tab.classList.toggle("active", isSelected);
      tab.setAttribute("aria-selected", String(isSelected));
    });

    filenameEl.textContent = snippet.filename;
    badgeEl.textContent = snippet.badge;
    codeEl.innerHTML = highlightCode(snippet.code);

    if (autoRun) {
      runSnippet(langKey);
    } else {
      clearRunTimers();
      terminalStatus.textContent = "Ready";
      terminalOutput.innerHTML = `<div class="term-line cmd">Click "Run Code" to execute ${escapeHtml(snippet.filename)}</div>`;
    }
  }

  studioTabs.forEach((tab) => {
    tab.addEventListener("click", () => loadPlayground(tab.dataset.lang, true));
  });

  runBtn?.addEventListener("click", () => runSnippet(activeLang));

  copyCodeBtn?.addEventListener("click", async () => {
    const snippet = PLAYGROUND_SNIPPETS[activeLang];
    if (!snippet) return;
    try {
      await navigator.clipboard.writeText(snippet.code);
      copyCodeBtn.textContent = "Copied ✓";
      setTimeout(() => {
        copyCodeBtn.textContent = "Copy";
      }, 1500);
    } catch {
      copyCodeBtn.textContent = "Copy";
    }
  });

  loadPlayground("cpp", true);

  // ----------------------------------------------------------
  // 3. Course Grid Rendering & Filtering
  // ----------------------------------------------------------
  const coursesGrid = document.getElementById("coursesGrid");
  const filterPills = document.querySelectorAll(".filter-pill");

  function renderCourses(filter = "all") {
    const filtered =
      filter === "all"
        ? COURSES
        : COURSES.filter((course) => course.category === filter);

    coursesGrid.innerHTML = filtered
      .map(
        (course) => `
      <article class="course-card" style="--course-accent: ${course.accent}; --course-soft: ${course.accentSoft};">
        <div class="course-top">
          <div class="course-badge-icon">${escapeHtml(course.iconLabel)}</div>
          <span class="course-level">${escapeHtml(course.level)}</span>
        </div>

        <div>
          <h3>${escapeHtml(course.title)}</h3>
          <p class="course-tagline">${escapeHtml(course.tagline)}</p>
        </div>

        <ul class="course-highlights">
          ${course.highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
        </ul>

        <div class="course-meta-row">
          <span>${escapeHtml(course.duration)}</span>
          <span>${escapeHtml(course.schedule)}</span>
          <span>${escapeHtml(course.projectsCount)}</span>
        </div>

        <div class="course-actions">
          <button type="button" class="btn btn-ghost btn-sm" data-view-syllabus="${course.id}">
            View Syllabus
          </button>
          <button type="button" class="btn btn-primary btn-sm" data-quick-enroll="${escapeHtml(course.title)}">
            Book Demo
          </button>
        </div>
      </article>
    `
      )
      .join("");
  }

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      filterPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      renderCourses(pill.dataset.filter);
    });
  });

  renderCourses("all");

  // ----------------------------------------------------------
  // 4. Syllabus Slide-Over Drawer
  // ----------------------------------------------------------
  const drawer = document.getElementById("syllabusDrawer");
  const backdrop = document.getElementById("syllabusBackdrop");
  const closeDrawerBtn = document.getElementById("closeDrawerBtn");
  const drawerTitle = document.getElementById("drawerTitle");
  const drawerLevel = document.getElementById("drawerLevel");
  const drawerBody = document.getElementById("drawerBody");
  const drawerEnrollBtn = document.getElementById("drawerEnrollBtn");

  let activeCourseForDrawer = null;

  function openSyllabus(courseId) {
    const course = COURSES.find((c) => c.id === courseId);
    if (!course) return;

    activeCourseForDrawer = course;
    drawerLevel.textContent = `${course.level} · ${course.duration}`;
    drawerTitle.textContent = course.title;

    drawerBody.innerHTML = `
      <p class="drawer-summary">${escapeHtml(course.summary)}</p>

      <div class="drawer-stats">
        <span>${escapeHtml(course.duration)}</span>
        <span>${escapeHtml(course.schedule)}</span>
        <span>${escapeHtml(course.projectsCount)}</span>
      </div>

      <div>
        <div class="drawer-section-title">WEEK-BY-WEEK SYLLABUS</div>
        <div class="module-list">
          ${course.syllabus
            .map(
              (mod) => `
            <div class="module-item">
              <span class="module-week">${escapeHtml(mod.week)}</span>
              <h4>${escapeHtml(mod.title)}</h4>
              <p>${escapeHtml(mod.topics)}</p>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div>
        <div class="drawer-section-title">CAPSTONE PROJECTS YOU WILL BUILD</div>
        <ul class="project-pills">
          ${course.projects.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}
        </ul>
      </div>
    `;

    backdrop.removeAttribute("hidden");
    drawer.removeAttribute("hidden");
    document.body.style.overflow = "hidden";
    closeDrawerBtn.focus();
  }

  function closeSyllabus() {
    backdrop.setAttribute("hidden", "");
    drawer.setAttribute("hidden", "");
    document.body.style.overflow = "";
  }

  function jumpToEnrollWithCourse(courseTitle) {
    const courseSelect = document.getElementById("courseSelect");
    const enrollSection = document.getElementById("enroll");
    if (courseSelect) {
      const matchingOption = Array.from(courseSelect.options).find(
        (opt) => opt.value === courseTitle
      );
      if (matchingOption) courseSelect.value = courseTitle;
    }
    closeSyllabus();
    enrollSection?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.getElementById("studentName")?.focus(), 450);
  }

  document.addEventListener("click", (e) => {
    const syllabusBtn = e.target.closest("[data-view-syllabus]");
    if (syllabusBtn) {
      openSyllabus(syllabusBtn.dataset.viewSyllabus);
      return;
    }

    const quickEnrollBtn = e.target.closest("[data-quick-enroll]");
    if (quickEnrollBtn) {
      jumpToEnrollWithCourse(quickEnrollBtn.dataset.quickEnroll);
      return;
    }

    const quickCourseLink = e.target.closest("[data-open-course], [data-quick-course]");
    if (quickCourseLink) {
      const id = quickCourseLink.dataset.openCourse || quickCourseLink.dataset.quickCourse;
      openSyllabus(id);
    }
  });

  drawerEnrollBtn?.addEventListener("click", () => {
    if (activeCourseForDrawer) {
      jumpToEnrollWithCourse(activeCourseForDrawer.title);
    }
  });

  closeDrawerBtn?.addEventListener("click", closeSyllabus);
  backdrop?.addEventListener("click", closeSyllabus);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !drawer.hasAttribute("hidden")) {
      closeSyllabus();
    }
  });

  // ----------------------------------------------------------
  // 5. Interactive Track Finder Quiz
  // ----------------------------------------------------------
  const finderResult = document.getElementById("finderResult");
  const quizState = {
    experience: "beginner",
    goal: "web",
  };

  function computeRecommendation({ experience, goal }) {
    if (goal === "dsa") {
      return {
        tag: "RECOMMENDED STARTING TRACK",
        courseId: "cpp",
        courseTitle: "C++ & DSA Mastery",
        reason:
          experience === "beginner"
            ? "Even as a beginner, C++ gives you crystal-clear foundations in memory, logic, and problem-solving — ideal for school, college, and coding interviews."
            : "Since you already know basic syntax, jump straight into STL, recursion, trees, graphs, and interview patterns with C++.",
        path: ["C++ Core & Memory", "STL & OOP", "DSA & Interview Patterns"],
      };
    }

    if (goal === "automation") {
      return {
        tag: "FASTEST ON-RAMP TO CODING",
        courseId: "python",
        courseTitle: "Python Zero-to-Builder",
        reason:
          "Python lets you focus 100% on problem-solving and building useful scripts, bots, and APIs without getting bogged down by verbose syntax.",
        path: ["Python Basics", "Automation & APIs", "FastAPI + SQLite"],
      };
    }

    if (goal === "backend") {
      if (experience === "js-ready") {
        return {
          tag: "DIRECT BACKEND TRACK",
          courseId: "nodejs",
          courseTitle: "Node.js Backend Engineering",
          reason:
            "With JavaScript fundamentals already in place, you’re ready to build REST APIs, JWT authentication, databases, and WebSocket servers in Node.js.",
          path: ["Node.js Runtime", "Express & Databases", "Auth & WebSockets"],
        };
      }
      return {
        tag: "BACKEND FOUNDATIONS PATH",
        courseId: "javascript",
        courseTitle: "Modern JavaScript Deep Dive",
        reason:
          "Master async JavaScript, closures, and APIs first — then transition smoothly into Node.js Backend Engineering (or start with Python FastAPI).",
        path: ["Modern JavaScript", "Node.js & Express", "PostgreSQL & Auth"],
      };
    }

    // Default: goal === "web"
    if (experience === "js-ready") {
      return {
        tag: "NEXT-STEP FRONTEND TRACK",
        courseId: "react",
        courseTitle: "React.js UI Studio",
        reason:
          "Since you already know JavaScript basics, level up into modern component architecture, hooks, routing, and real SaaS dashboards with React.js.",
        path: ["React.js Studio", "Node.js Backend", "Full-Stack Deployment"],
      };
    }

    return {
      tag: "WEB DEVELOPMENT LAUNCHPAD",
      courseId: "javascript",
      courseTitle: "Modern JavaScript Deep Dive",
      reason:
        "Every great React & Node developer starts with deep JavaScript mastery. Build interactive browser apps first, then unlock React.js and Node.js.",
      path: ["Modern JavaScript", "React.js Studio", "Node.js Backend"],
    };
  }

  function renderQuizResult() {
    const rec = computeRecommendation(quizState);
    finderResult.innerHTML = `
      <div>
        <span class="result-tag">${escapeHtml(rec.tag)}</span>
        <h3>Start with ${escapeHtml(rec.courseTitle)}</h3>
      </div>
      <p>${escapeHtml(rec.reason)}</p>
      <div class="path-chain">
        ${rec.path
          .map(
            (step, i) =>
              `<span class="path-chip">${escapeHtml(step)}</span>${
                i < rec.path.length - 1 ? '<span class="flow-arrow">→</span>' : ""
              }`
          )
          .join("")}
      </div>
      <div class="course-actions">
        <button type="button" class="btn btn-ghost btn-sm" data-view-syllabus="${rec.courseId}">
          Inspect Syllabus
        </button>
        <button type="button" class="btn btn-primary btn-sm" data-quick-enroll="${escapeHtml(rec.courseTitle)}">
          Book Free Demo
        </button>
      </div>
    `;
  }

  document.querySelectorAll(".quiz-options").forEach((group) => {
    group.addEventListener("click", (e) => {
      const btn = e.target.closest(".quiz-opt");
      if (!btn) return;
      const key = group.dataset.quiz;
      quizState[key] = btn.dataset.value;

      group.querySelectorAll(".quiz-opt").forEach((opt) => opt.classList.remove("active"));
      btn.classList.add("active");
      renderQuizResult();
    });
  });

  renderQuizResult();

  // ----------------------------------------------------------
  // 6. FAQ Accordion
  // ----------------------------------------------------------
  const faqList = document.getElementById("faqList");
  if (faqList) {
    faqList.innerHTML = FAQS.map(
      (item, idx) => `
      <div class="faq-item ${idx === 0 ? "open" : ""}">
        <button type="button" class="faq-trigger" aria-expanded="${idx === 0}">
          <span>${escapeHtml(item.q)}</span>
          <span class="faq-plus" aria-hidden="true">+</span>
        </button>
        <div class="faq-panel" ${idx === 0 ? "" : "hidden"}>
          <p>${escapeHtml(item.a)}</p>
        </div>
      </div>
    `
    ).join("");

    faqList.addEventListener("click", (e) => {
      const trigger = e.target.closest(".faq-trigger");
      if (!trigger) return;

      const item = trigger.closest(".faq-item");
      const panel = item.querySelector(".faq-panel");
      const isOpen = item.classList.contains("open");

      item.classList.toggle("open", !isOpen);
      trigger.setAttribute("aria-expanded", String(!isOpen));
      if (isOpen) {
        panel.setAttribute("hidden", "");
      } else {
        panel.removeAttribute("hidden");
      }
    });
  }

  // ----------------------------------------------------------
  // 7. Demo Booking Form Handler
  // ----------------------------------------------------------
  const demoForm = document.getElementById("demoForm");
  const formSuccess = document.getElementById("formSuccess");
  const confirmName = document.getElementById("confirmName");
  const confirmSummary = document.getElementById("confirmSummary");
  const mailtoConfirmBtn = document.getElementById("mailtoConfirmBtn");
  const copyBookingBtn = document.getElementById("copyBookingBtn");
  const resetFormBtn = document.getElementById("resetFormBtn");

  let lastBookingText = "";

  demoForm?.addEventListener("submit", (e) => {
    e.preventDefault();

    const nameInput = document.getElementById("studentName");
    const contactInput = document.getElementById("studentContact");
    const courseSelect = document.getElementById("courseSelect");
    const formatSelect = document.getElementById("formatSelect");
    const goalInput = document.getElementById("studentGoal");

    const name = nameInput.value.trim();
    const contact = contactInput.value.trim();

    nameInput.classList.toggle("input-error", !name);
    contactInput.classList.toggle("input-error", !contact);

    if (!name || !contact) {
      (!name ? nameInput : contactInput).focus();
      return;
    }

    const course = courseSelect.value;
    const format = formatSelect.value;
    const goal = goalInput.value.trim() || "Not specified";

    lastBookingText = [
      `Demo Class Request — ${SITE_CONFIG.brandName} ${SITE_CONFIG.brandTag}`,
      `Name: ${name}`,
      `Contact: ${contact}`,
      `Course: ${course}`,
      `Format: ${format}`,
      `Goal/Level: ${goal}`,
    ].join("\n");

    confirmName.textContent = name;
    confirmSummary.textContent = `You requested a free 30-min demo for "${course}" (${format}). We'll reach out via ${contact}.`;

    const subject = encodeURIComponent(`Free Coding Demo Request — ${course} (${name})`);
    const body = encodeURIComponent(lastBookingText);
    mailtoConfirmBtn.href = `mailto:${SITE_CONFIG.contactEmail}?subject=${subject}&body=${body}`;

    demoForm.setAttribute("hidden", "");
    formSuccess.removeAttribute("hidden");
  });

  copyBookingBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(lastBookingText);
      copyBookingBtn.textContent = "Copied ✓";
      setTimeout(() => {
        copyBookingBtn.textContent = "Copy Details";
      }, 1600);
    } catch {
      copyBookingBtn.textContent = "Copy Details";
    }
  });

  resetFormBtn?.addEventListener("click", () => {
    formSuccess.setAttribute("hidden", "");
    demoForm.removeAttribute("hidden");
  });

  // Footer Year
  const yearSpan = document.getElementById("yearSpan");
  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }
})();
