/**
 * Easy-to-customize data for Vivek's Coding Classes.
 * Edit instructor info, course syllabi, playground snippets, and FAQs here.
 */

export const SITE_CONFIG = {
  brandName: "CodeCraft",
  brandTag: "by Vivek",
  instructorName: "Vivek",
  instructorRole: "Software Engineer & Coding Mentor",
  contactEmail: "hello@codecraftclasses.dev",
  location: "Online Live Worldwide (IST / Flexible Global Slots)",
};

export const PLAYGROUND_SNIPPETS = {
  dsa: {
    id: "dsa",
    label: "DSA",
    filename: "two_sum_dsa.py",
    badge: "DSA • O(n) Hash Map",
    code: `def find_pair(nums: list[int], target: int) -> list[int]:
    seen: dict[int, int] = {}
    for i, num in enumerate(nums):
        need = target - num
        if need in seen:
            return [seen[need], i]
        seen[num] = i
    return [-1, -1]

result = find_pair([2, 7, 11, 15], 9)
print(f"Pair indices: {result}")`,
    output: [
      "$ python3 two_sum_dsa.py",
      "Pair indices: [0, 1]",
      "✓ Complexity: O(n) time | O(n) space — Ready for interviews!",
    ],
  },
  python: {
    id: "python",
    label: "Python",
    filename: "study_tracker.py",
    badge: "Python 3.12",
    code: `from dataclasses import dataclass

@dataclass
class StudentProgress:
    name: str
    completed_modules: int
    total_modules: int = 8

    @property
    def mastery(self) -> str:
        pct = (self.completed_modules / self.total_modules) * 100
        return f"{self.name}: {pct:.0f}% complete"

learner = StudentProgress("Aarav", completed_modules=6)
print(learner.mastery)
print("Next unlock -> Async APIs & FastAPI 🚀")`,
    output: [
      "$ python3 study_tracker.py",
      "Aarav: 75% complete",
      "Next unlock -> Async APIs & FastAPI 🚀",
      "✓ Clean, Pythonic, production-ready!",
    ],
  },
  javascript: {
    id: "javascript",
    label: "JavaScript",
    filename: "async_pipeline.js",
    badge: "ES2024",
    code: `async function fetchCoursePulse(track) {
  const tracks = {
    js: { projects: 5, focus: "Event Loop & DOM" },
    react: { projects: 4, focus: "Hooks & State" }
  };

  const data = await Promise.resolve(tracks[track]);
  return \`[\${track.toUpperCase()}] \${data.projects} projects · \${data.focus}\`;
}

fetchCoursePulse("js").then(console.log);`,
    output: [
      "$ node async_pipeline.js",
      "[JS] 5 projects · Event Loop & DOM",
      "✓ Promise resolved cleanly on microtask queue!",
    ],
  },
  react: {
    id: "react",
    label: "React.js",
    filename: "CourseCard.jsx",
    badge: "React 19",
    code: `import { useState } from "react";

export function CourseCard({ title, seatsLeft }) {
  const [enrolled, setEnrolled] = useState(false);

  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{enrolled ? "Seat reserved!" : \`\${seatsLeft} seats left\`}</p>
      <button onClick={() => setEnrolled(true)}>
        {enrolled ? "Enrolled ✓" : "Join Live Cohort"}
      </button>
    </div>
  );
}`,
    output: [
      "$ vite dev -> Rendering <CourseCard title=\"React Studio\" />",
      "UI State: [Enrolled ✓] • Re-render time: 0.4ms",
      "✓ Zero prop-drilling. Interactive components from Day 1!",
    ],
  },
  nodejs: {
    id: "nodejs",
    label: "Node.js",
    filename: "server.mjs",
    badge: "Node + Express",
    code: `import express from "express";

const app = express();
app.use(express.json());

app.get("/api/classes", (req, res) => {
  res.json({
    live: true,
    tracks: ["DSA", "Python", "JS", "React", "Node.js"],
    nextDemo: "This Saturday • 6:00 PM"
  });
});

app.listen(3000, () => console.log("API live on :3000"));`,
    output: [
      "$ node server.mjs",
      "API live on :3000",
      "GET /api/classes 200 OK (1.8ms)",
      '{"live":true,"tracks":["DSA","Python","JS","React","Node.js"]}',
    ],
  },
};

export const COURSES = [
  {
    id: "dsa",
    title: "DSA Mastery",
    tagline: "Think algorithmically, build rock-solid logic & ace coding interviews.",
    category: "foundations",
    level: "Beginner → Advanced",
    duration: "10 Weeks",
    schedule: "3 Live Classes / Week",
    projectsCount: "4 Mini-Engines + 120+ Problems",
    accent: "#3b82f6",
    accentSoft: "rgba(59, 130, 246, 0.14)",
    iconLabel: "DSA",
    summary:
      "Master Data Structures & Algorithms from scratch — complexity analysis, hashing, recursion, trees, graphs, and dynamic programming so every interview problem feels solvable.",
    highlights: [
      "Big-O time/space complexity & problem-solving patterns",
      "Arrays, Hash Maps, Two Pointers & Sliding Window",
      "Trees, Graphs, Recursion & Dynamic Programming",
      "Live dry-runs & LeetCode interview pattern mastery",
    ],
    projects: [
      "In-Memory LRU Cache & Key-Value Engine",
      "Autocomplete Prefix Tree (Trie) Search",
      "Shortest-Path Route Finder using Dijkstra",
    ],
    syllabus: [
      {
        week: "Weeks 1–2",
        title: "Complexity, Arrays & Hashing",
        topics: "Big-O analysis, arrays, hash maps, sets, two pointers & sliding window patterns.",
      },
      {
        week: "Weeks 3–4",
        title: "Recursion, Linked Lists, Stacks & Queues",
        topics: "Call stack tracing, recursion & backtracking, monotonic stacks, queues & deques.",
      },
      {
        week: "Weeks 5–7",
        title: "Trees, Heaps & Binary Search",
        topics: "Binary search on answers, binary trees, BSTs, tries, priority queues & heaps.",
      },
      {
        week: "Weeks 8–10",
        title: "Graphs, Dynamic Programming & Mock Sprints",
        topics: "BFS/DFS, topological sort, shortest paths, memoization, tabulation & live mocks.",
      },
    ],
  },
  {
    id: "python",
    title: "Python Zero-to-Builder",
    tagline: "Clean syntax, automation, APIs & strong programming logic.",
    category: "foundations",
    level: "Absolute Beginner Friendly",
    duration: "8 Weeks",
    schedule: "3 Live Classes / Week",
    projectsCount: "5 Hands-On Projects",
    accent: "#f59e0b",
    accentSoft: "rgba(245, 158, 11, 0.14)",
    iconLabel: "PY",
    summary:
      "Go from your very first line of code to building smart automation scripts, CLI tools, data parsers, and clean backend APIs with Python.",
    highlights: [
      "Zero-fluff logic building for first-time coders",
      "Comprehensions, decorators, modules & OOP",
      "Working with files, JSON, web APIs & automation",
      "Intro to FastAPI & SQLite database persistence",
    ],
    projects: [
      "Smart Expense & CSV Budget Analyzer",
      "Automated Web & Price Alert Bot",
      "RESTful Task API with FastAPI + SQLite",
    ],
    syllabus: [
      {
        week: "Weeks 1–2",
        title: "Programming Foundations",
        topics: "Control flow, functions, strings, lists, dicts, debugging mindset.",
      },
      {
        week: "Weeks 3–4",
        title: "Pythonic Patterns & OOP",
        topics: "List/dict comprehensions, file I/O, error handling, classes & dataclasses.",
      },
      {
        week: "Weeks 5–6",
        title: "Automation & External APIs",
        topics: "Virtualenvs, pip, requests, web scraping basics, task automation scripts.",
      },
      {
        week: "Weeks 7–8",
        title: "Backend APIs with FastAPI",
        topics: "Pydantic validation, routing, SQLite CRUD, packaging & Git workflow.",
      },
    ],
  },
  {
    id: "javascript",
    title: "Modern JavaScript Deep Dive",
    tagline: "Understand the engine, async code & interactive web apps.",
    category: "frontend",
    level: "Beginner → Intermediate",
    duration: "8 Weeks",
    schedule: "3 Live Classes / Week",
    projectsCount: "5 Browser Projects",
    accent: "#eab308",
    accentSoft: "rgba(234, 179, 8, 0.14)",
    iconLabel: "JS",
    summary:
      "Stop guessing how JavaScript works. Learn closures, the event loop, DOM manipulation, fetch APIs, and clean ES6+ architecture.",
    highlights: [
      "Deep mental model of scope, closures & `this`",
      "Event loop, Promises & async/await mastery",
      "DOM events, delegation, localStorage & state",
      "Real API integrations & clean modular code",
    ],
    projects: [
      "Interactive Kanban Productivity Board",
      "Live Weather & Air-Quality Explorer",
      "Typing Speed & Code Quiz Arena",
    ],
    syllabus: [
      {
        week: "Weeks 1–2",
        title: "ES6+ Core & Functional JS",
        topics: "Types, closures, higher-order functions, destructuring, array pipelines.",
      },
      {
        week: "Weeks 3–4",
        title: "DOM & Browser Engineering",
        topics: "DOM tree, event bubbling/delegation, forms, animations, state persistence.",
      },
      {
        week: "Weeks 5–6",
        title: "Async JavaScript & Internals",
        topics: "Call stack, microtask queue, Promises, async/await, Fetch & error states.",
      },
      {
        week: "Weeks 7–8",
        title: "Architecture & Capstone Build",
        topics: "ES Modules, debouncing/throttling, clean separation of concerns, deployment.",
      },
    ],
  },
  {
    id: "react",
    title: "React.js UI Studio",
    tagline: "Build fast, scalable modern web apps companies actually hire for.",
    category: "frontend",
    level: "Intermediate (Needs Basic JS)",
    duration: "8 Weeks",
    schedule: "3 Live Classes / Week",
    projectsCount: "4 Production-Style Apps",
    accent: "#06b6d4",
    accentSoft: "rgba(6, 182, 212, 0.14)",
    iconLabel: "JSX",
    summary:
      "Think in components. Master hooks, custom hooks, routing, API state, forms, performance optimization, and modern responsive UI architecture.",
    highlights: [
      "Component composition & unidirectional data flow",
      "useState, useEffect, useRef, useReducer & custom hooks",
      "Client routing, auth flows & optimistic UI",
      "Deployment, bundle tuning & portfolio polish",
    ],
    projects: [
      "SaaS Subscription & Analytics Dashboard",
      "E-Commerce Storefront with Cart & Filters",
      "Real-Time Collaborative Notes App",
    ],
    syllabus: [
      {
        week: "Weeks 1–2",
        title: "Thinking in React & JSX",
        topics: "Components, props, conditional UI, lists/keys, state updates & lifting state.",
      },
      {
        week: "Weeks 3–4",
        title: "Hooks & Side Effects Mastery",
        topics: "useEffect lifecycle pitfalls, custom hooks, refs, debounced search UI.",
      },
      {
        week: "Weeks 5–6",
        title: "Routing, Context & Data Fetching",
        topics: "React Router, Context API, loading/error boundaries, form validation.",
      },
      {
        week: "Weeks 7–8",
        title: "Performance & Capstone Launch",
        topics: "Memoization, code splitting, Tailwind/CSS architecture, Vercel deployment.",
      },
    ],
  },
  {
    id: "nodejs",
    title: "Node.js Backend Engineering",
    tagline: "Design secure APIs, databases, auth & real-time servers.",
    category: "backend",
    level: "Intermediate (Needs Basic JS)",
    duration: "8 Weeks",
    schedule: "3 Live Classes / Week",
    projectsCount: "4 Backend Systems",
    accent: "#10b981",
    accentSoft: "rgba(16, 185, 129, 0.14)",
    iconLabel: "NODE",
    summary:
      "Go beyond tutorials and learn how real backends work — Express/REST APIs, JWT auth, MongoDB & PostgreSQL modeling, WebSockets, and cloud deployment.",
    highlights: [
      "Node runtime, streams, buffers & event-driven I/O",
      "RESTful API design, middleware & validation",
      "JWT authentication, bcrypt & role-based access",
      "Databases (PostgreSQL/MongoDB) & live deployment",
    ],
    projects: [
      "URL Shortener with Analytics & Rate Limiter",
      "Full Auth & Role-Protected Course API",
      "Real-Time Chat Server with WebSockets",
    ],
    syllabus: [
      {
        week: "Weeks 1–2",
        title: "Node.js Runtime & HTTP Internals",
        topics: "Modules, fs/streams, async patterns, building a raw HTTP server, Express setup.",
      },
      {
        week: "Weeks 3–4",
        title: "REST APIs & Database Modeling",
        topics: "Controllers, validation, PostgreSQL/MongoDB schemas, indexing & pagination.",
      },
      {
        week: "Weeks 5–6",
        title: "Authentication, Security & Files",
        topics: "Hashing, JWTs, refresh tokens, CORS, rate limiting, error middleware.",
      },
      {
        week: "Weeks 7–8",
        title: "Real-Time WebSockets & Deploy",
        topics: "Socket.io rooms, env configs, logging, Docker basics & cloud hosting.",
      },
    ],
  },
];

export const FAQS = [
  {
    q: "I have zero coding experience. Which course should I start with?",
    a: "Start with Python Zero-to-Builder if you want the gentlest, fastest start into programming and automation, or DSA Mastery if you know basic syntax and want rock-solid problem-solving & interview skills!",
  },
  {
    q: "Are these pre-recorded videos or live classes?",
    a: "100% live, interactive classes in small batches (or 1-on-1). You write code alongside me, share your screen when stuck, and get real-time feedback. Every session is also recorded so you can revise anytime.",
  },
  {
    q: "How do React.js and Node.js connect together?",
    a: "They pair naturally! Once you finish Modern JavaScript (or already know JS basics), React.js teaches you how to build dynamic frontends and Node.js teaches you how to build the backend APIs and databases powering them.",
  },
  {
    q: "What if I miss a class or get stuck on homework?",
    a: "You get HD session recordings right after class, plus dedicated doubt-solving support via Discord/WhatsApp between sessions so you never stay stuck for days.",
  },
  {
    q: "Can I book a free trial class before enrolling?",
    a: "Yes! Every student starts with a free 30-minute demo & roadmap call where we discuss your goals, write a bit of code together, and pick the best track for you.",
  },
];
