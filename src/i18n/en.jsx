import { FAQS, SITE_CONFIG } from "../data/courses";

/**
 * English UI text. mr.jsx must keep exactly the same shape.
 * Course content (titles, syllabus…) comes from Firestore / data/courses.js;
 * its Marathi version lives in courses.mr.js.
 */
const en = {
  meta: {
    title: "CodeCraft by Vivek — Live Online Coding Classes (DSA, Python, Full-Stack Web, Java)",
  },

  lang: {
    // Shown on the switch button: the language you will switch TO.
    switchTo: "मराठी",
    switchAria: "मराठीत पाहा (View in Marathi)",
  },

  header: {
    brandAria: "CodeCraft by Vivek Home",
    navAria: "Primary navigation",
    nav: {
      courses: "Courses",
      "track-finder": "Find Your Track",
      about: "Mentors",
      "how-it-works": "How It Works",
      resume: "Resume",
      pricing: "Pricing",
      faq: "FAQ",
    },
    themeAria: "Toggle light or dark theme",
    themeTitle: "Switch theme",
    openMenu: "Open menu",
    bookDemo: "Book Free Demo",
  },

  hero: {
    pill: "Live Online Classes · Batches for College Students",
    titleA: "Learn to Code Like an Engineer.",
    titleB: "Build Things You’re Proud Of.",
    subtitle: (
      <>
        Master <strong>DSA</strong>, <strong>Python</strong>, <strong>Full-Stack Web Development</strong>,
        and <strong>Java with Hibernate</strong> through live interactive sessions, real-world projects, and
        line-by-line mentor feedback — never boring slide decks.
      </>
    ),
    ctaDemo: "Book a Free Demo Class",
    ctaCourses: "Explore All 4 Courses",
    metrics: [
      { k: "4 Core Tracks", v: "DSA · Python · Full-Stack · Java" },
      { k: "Project-First", v: "Build 20+ real apps & systems" },
      { k: "Live Debugging", v: "Code together on screen every class" },
    ],
  },

  playground: {
    aria: "Interactive coding playground preview",
    tabsAria: "Language examples",
    copyTitle: "Copy snippet",
    copy: "Copy",
    copied: "Copied ✓",
    run: "Run Code",
    terminal: "TERMINAL OUTPUT",
    running: "Running...",
    done: "Executed • 0 errors",
  },

  stack: {
    aria: "Technologies taught",
    label: "CURRICULUM STACK",
    items: {
      dsa: "Interview-Ready DSA",
      python: "Python 3",
      fullstack: "Full-Stack Web (JS · React · Node)",
      java: "Java & Hibernate",
    },
    extra: "Git, SQL & System Logic",
  },

  courses: {
    eyebrow: "STRUCTURED CURRICULUM",
    title: "Four Focused Courses. Zero Fluff.",
    desc:
      "Whether you’re writing your first loop or shipping full-stack web apps and Java backends, every course is built around live problem-solving and real projects.",
    filterAria: "Filter courses by track",
    filters: {
      all: (n) => `All Tracks (${n})`,
      foundations: "Foundations (DSA / Python)",
      web: "Full-Stack Web",
      java: "Java Backend",
    },
    addon: "Free resume building add-on",
    viewSyllabus: "View Syllabus",
    bookDemo: "Book Demo",
    loading: "Loading courses…",
    empty: "No courses in this track yet.",
  },

  finder: {
    eyebrow: "NOT SURE WHERE TO START?",
    title: "Find Your Ideal Coding Track in 15 Seconds",
    desc: "Pick your current level and what excites you most — get a personalized starting point and learning path.",
    questions: {
      experience: {
        label: "1. Your current coding experience",
        options: {
          beginner: "Total Beginner",
          basics: "Know Basic Syntax",
          "js-ready": "Know JavaScript Already",
        },
      },
      goal: {
        label: "2. What do you want to achieve first?",
        options: {
          web: "Build Websites & Apps",
          dsa: "Crack Interviews & DSA",
          automation: "Python, Automation & Logic",
          java: "Java & Enterprise Backend",
        },
      },
    },
    startWith: (title) => `Start with ${title}`,
    inspect: "Inspect Syllabus",
    bookDemo: "Book Free Demo",
    recs: {
      dsa: {
        tag: "RECOMMENDED STARTING TRACK",
        courseTitle: "Interview-Ready DSA",
        reasonBeginner:
          "Start from the basics and learn the most-asked interview patterns step by step — ideal for placements and coding interviews.",
        reason:
          "Since you already know basic syntax, jump straight into the most-asked interview patterns and timed mock rounds.",
        path: ["Problem-Solving Basics", "Most-Asked Patterns", "Mock Interviews"],
      },
      automation: {
        tag: "FASTEST ON-RAMP TO CODING",
        courseTitle: "Python Zero-to-Builder",
        reason:
          "Python lets you focus 100% on problem-solving and building useful scripts, bots, and APIs without getting bogged down by verbose syntax.",
        path: ["Python Basics", "Automation & APIs", "FastAPI + SQLite"],
      },
      java: {
        tag: "ENTERPRISE BACKEND TRACK",
        courseTitle: "Java Backend with Hibernate",
        reasonBeginner:
          "Start with Core Java and OOP from scratch, then learn to connect your code to real databases with SQL, JDBC and Hibernate.",
        reason:
          "Use your basics to master OOP, collections and Java 8, then build database-backed applications with Hibernate ORM.",
        path: ["Core Java & OOP", "SQL & JDBC", "Hibernate ORM"],
      },
      web: {
        tag: "WEB DEVELOPMENT LAUNCHPAD",
        tagJs: "FAST-TRACK FULL-STACK",
        courseTitle: "Full-Stack Web Development",
        reason:
          "One connected path: learn modern JavaScript, build interfaces with React.js, then power them with Node.js & Express — and deploy it all live.",
        reasonJs:
          "You already know JavaScript, so you'll move quickly through the basics and spend most of your time on React.js, Node.js APIs and deployment.",
        path: ["JavaScript", "React.js", "Node.js & Deploy"],
      },
    },
  },

  about: {
    mentors: {
      "Vivek Thorat": { name: "Vivek Thorat", role: "Software Engineer & Coding Mentor" },
      "Atharva Shinde": { name: "Atharva Shinde", role: "Coding Mentor" },
    },
    contact: {
      linkedin: (name) => `${name} on LinkedIn`,
      email: (name, email) => `Email ${name}: ${email}`,
      phone: (name, phone) => `Call ${name}: ${phone}`,
    },
    facts: [
      { k: "Format", v: "Live Interactive Batches" },
      { k: "Style", v: "First Principles + Live Debugging" },
      { k: "Support", v: "Code Reviews & Doubt Support" },
    ],
    eyebrow: "MEET YOUR MENTORS",
    title: "Learn From Mentors Who Teach You How Real Engineers Think.",
    lead: (
      <>
        Most students don’t struggle with coding because it’s too hard — they struggle because tutorials skip the{" "}
        <em>“why”</em> and jump straight into memorizing syntax.
      </>
    ),
    body: (
      <>
        We started these classes to give students the mentorship we wished we had when learning to code: clear mental
        models, patient live explanations, and real hands-on building from day one. Whether you’re a school/college
        student preparing for placements with <strong>DSA</strong>, starting fresh with <strong>Python</strong>,
        building modern web apps with <strong>JavaScript, React.js &amp; Node.js</strong>, or learning backend
        development with <strong>Java, SQL &amp; Hibernate</strong>, we write every line together and debug errors in
        real time so nothing feels like magic.
      </>
    ),
    pillars: [
      {
        title: "Mental Models First",
        body: "Understand memory, scope, async flow, and architecture — not just copy-paste recipes.",
      },
      {
        title: "Bugs Are Teaching Moments",
        body: "We debug live together so reading stack traces and fixing errors becomes second nature.",
      },
      {
        title: "Line-by-Line Code Review",
        body: "Every project you submit gets personal feedback on structure, naming, and edge cases.",
      },
      {
        title: "Learn at Your Pace",
        body: "Live batches with weekday and weekend timings, built around school, college, or a career switch.",
      },
    ],
  },

  how: {
    eyebrow: "THE LEARNING EXPERIENCE",
    title: "Why Students Fall in Love With These Classes",
    desc: "A clear, supportive rhythm that turns confusion into confidence week after week.",
    step: (n) => `Step ${n}`,
    steps: [
      {
        title: "Free 30-Min Trial & Roadmap",
        body: "We hop on a live call, test your comfort level, write a quick snippet together, and pick the exact track that fits your goals.",
      },
      {
        title: "Live Interactive Coding",
        body: "No passive lectures. You code alongside me in live batches, ask questions anytime, and get every session’s recording.",
      },
      {
        title: "Build & Ship Real Projects",
        body: "Every module ends with a tangible project — CLI tools, APIs, dashboards, or full-stack web apps you can show on GitHub.",
      },
      {
        title: "Doubt Support & Career Polish",
        body: "Between classes, get fast help when stuck, plus code reviews, Git habits, and interview problem-solving drills.",
      },
    ],
    roadmaps: [
      {
        tag: "POPULAR COMBO TRACK",
        title: "Full-Stack Web Developer",
        nodes: ["JavaScript", "React.js", "Node.js"],
        joiner: "→",
        body: "Go from zero web knowledge to building and deploying complete frontend + backend web applications.",
      },
      {
        tag: "COMPUTER SCIENCE & INTERVIEWS",
        title: "Core Logic & Problem-Solving Track",
        nodes: ["Python Foundations", "Interview-Ready DSA"],
        joiner: "+",
        body: "Build rock-solid programming intuition, fast scripting skills, and deep algorithmic mastery for exams and tech interviews.",
      },
    ],
  },

  resume: {
    eyebrow: "FREE ADD-ON · INCLUDED WITH EVERY COURSE",
    title: "Free Resume Building Add-On",
    desc:
      "Great code gets you the job, and a great resume gets you the interview. Whichever course you join, you also get our resume building sessions at no extra cost.",
    features: [
      {
        title: "1-on-1 Resume Build Session",
        body: "We build your resume together, live, from a blank page to a recruiter-ready PDF.",
      },
      {
        title: "Project & Experience Makeover",
        body: "Turn your college projects and internships into strong points that recruiters notice.",
      },
      {
        title: "ATS-Friendly Template",
        body: "Get our proven developer resume template, the same one in the preview.",
      },
      {
        title: "GitHub & LinkedIn Polish",
        body: "Make your profiles and pinned repos back up everything your resume claims.",
      },
      {
        title: "Role-Specific Versions",
        body: "Separate resume versions for frontend, backend, full-stack and internship roles.",
      },
      {
        title: "Review Until It’s Ready",
        body: "Unlimited feedback rounds until you’re confident sending it out.",
      },
    ],
    bookDemo: "Book Free Demo",
    lockTitle: "Want a Resume Like This?",
    lockBody: "Join any course and we’ll build yours together, free.",
  },

  pricing: {
    eyebrow: "SIMPLE, STUDENT-FRIENDLY PRICING",
    title: "Course Fees",
    desc:
      "One fee covers the whole course. You don’t pay anything until after your free demo call, once you’re sure the course is right for you.",
    hrs: (n) => `${n} ${n === 1 ? "hr" : "hrs"}`,
    included: (hrs) => [
      `Live ${hrs} interactive classes`,
      "HD recordings of every session",
      "Doubt support on WhatsApp / Discord",
      "Code review on every project",
      "Free resume building add-on",
    ],
    includedAria: "Included with every course",
    mostPopular: "Most Popular",
    each: (hrs) => `${hrs} each`,
    liveTotal: (hrs) => (
      <>
        <strong>~{hrs}</strong> of live classes
      </>
    ),
    oneTime: "one-time fee",
    instalment: (count, amount) => `or ${count} monthly payments of ${amount}`,
    bookDemo: "Book Free Demo",
    loading: "Loading fees…",
    bundleEyebrow: "BUNDLE & SAVE",
    bundleTitle: null, // null = use PRICING.bundle.title
    bundleSave: (titles, amount) => `${titles}. Save ${amount} compared with buying them separately.`,
    askCombo: "Ask About the Combo",
  },

  durationNote: SITE_CONFIG.durationNote,

  enroll: {
    eyebrow: "START WITH ZERO RISK",
    title: "Book Your Free 30-Minute Demo Class",
    desc:
      "Tell me what you want to learn and your current level. We’ll schedule a friendly live demo session where you’ll experience my teaching style firsthand and leave with a custom learning plan.",
    perks: [
      "Live mini coding lesson in your chosen language",
      "Weekday & weekend batch options",
      "Personalized syllabus roadmap — zero obligation",
    ],
    // Keys are the English values saved to Firestore.
    formats: {
      "Weekday Batch": "Weekday Batch",
      "Weekend Batch": "Weekend Batch",
      "Open to either": "Open to either",
    },
    notSure: "Not sure yet — help me choose!",
    errors: {
      nameRequired: "Please enter your name.",
      nameShort: "Name must be at least 2 characters.",
      emailRequired: "Please enter your email address.",
      emailInvalid: "Please enter a valid email (e.g., name@example.com).",
      phoneRequired: "Please enter your phone or WhatsApp number.",
      phoneInvalid: "Please enter a valid phone number (7–15 digits).",
    },
    toastFix: "Please fix the highlighted form fields.",
    toastSuccess: "✓ Registration successful! Your demo request is booked.",
    toastFail: "Submission failed. Please try again.",
    formError: "Could not submit right now. Please check your connection or Firestore rules and try again.",
    successBadge: "✓ Registration Confirmed!",
    successTitle: (name) => `Awesome, ${name} — your demo is booked!`,
    successBody: (course, format, email, phone) =>
      `Your free 30-minute demo request for "${course}" (${format}) has been saved. We'll reach out via ${email} or ${phone}.`,
    refId: "Reference ID:",
    bookAnother: "Book Another Demo",
    explore: "Explore Courses",
    labels: {
      name: "Your Name",
      email: "Email",
      phone: "Phone Number",
      course: "Course Interest",
      format: "Preferred Batch",
      goal: "Your Current Level & Goal (Optional)",
    },
    placeholders: {
      name: "e.g., Ananya Sharma",
      goal: "e.g., First-year CS student wanting to master DSA, or beginner looking to build React + Node apps...",
    },
    submitting: "Submitting Request...",
    submit: "Request Free Demo Class",
    note: "Instant confirmation — we’ll reach out via email or phone to schedule your slot.",
  },

  faq: {
    eyebrow: "COMMON QUESTIONS",
    title: "Frequently Asked Questions",
    items: FAQS,
  },

  drawer: {
    fallbackTitle: "Course Syllabus",
    closeAria: "Close syllabus drawer",
    weekly: "WEEK-BY-WEEK SYLLABUS",
    capstone: "CAPSTONE PROJECTS YOU WILL BUILD",
    bookDemo: "Book Free Demo for This Course",
  },

  footer: {
    tagline: "Live, project-driven coding mentorship in DSA, Python, Full-Stack Web Development & Java.",
    coursesHead: "Courses",
    courses: {
      dsa: "Interview-Ready DSA",
      python: "Python",
      fullstack: "Full-Stack Web Development",
      java: "Java & Hibernate",
    },
    exploreHead: "Explore",
    explore: {
      "track-finder": "Track Finder",
      about: "Mentors",
      "how-it-works": "How Classes Work",
      resume: "Free Resume Add-On",
      enroll: "Book Free Demo",
    },
    copyright: (year) => `© ${year} CodeCraft by Vivek. Built with care for future engineers.`,
    backTop: "Back to top ↑",
  },

  notFound: {
    title: "Looks like this page took a wrong turn.",
    body: "Head back to the CodeCraft homepage to explore DSA, Python, Full-Stack Web Development & Java classes.",
    home: "Back to Home",
  },

  whatsapp: {
    message: "Hi Vivek! I found CodeCraft and I'd like to know more about your coding classes.",
    aria: "Chat with Vivek on WhatsApp",
    label: "Chat on WhatsApp",
  },
};

export default en;
