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
  // Digits only, with country code (used for wa.me links).
  whatsappNumber: "918788637472",
  location: "Online Live Worldwide (IST / Flexible Global Slots)",
  // Shown next to course durations: lengths are a plan, not a fixed promise.
  durationNote: "Course length is approximate. The number of weeks may vary based on how the batch progresses.",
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
    tracks: ["DSA", "Python", "Full-Stack", "Java"],
    nextDemo: "This Saturday • 6:00 PM"
  });
});

app.listen(3000, () => console.log("API live on :3000"));`,
    output: [
      "$ node server.mjs",
      "API live on :3000",
      "GET /api/classes 200 OK (1.8ms)",
      '{"live":true,"tracks":["DSA","Python","Full-Stack","Java"]}',
    ],
  },
  java: {
    id: "java",
    label: "Java",
    filename: "Student.java",
    badge: "Java 21 + Hibernate",
    code: `@Entity
@Table(name = "students")
public class Student {
    @Id
    @GeneratedValue
    private Long id;
    private String name;
    private String course;

    public Student(String name, String course) {
        this.name = name;
        this.course = course;
    }
}

// session.persist(new Student("Aarav", "Java + Hibernate"));`,
    output: [
      "$ mvn exec:java",
      "Hibernate: insert into students (course, name, id) values (?, ?, ?)",
      "Saved Student{id=1, name='Aarav'}",
      "✓ Object mapped to SQL table — no manual queries needed!",
    ],
  },
};

export const COURSES = [
  {
    id: "dsa",
    title: "Interview-Ready DSA",
    tagline: "Crack coding interviews by mastering the most-asked problem patterns.",
    category: "foundations",
    level: "Beginner → Interview Ready",
    duration: "12 Weeks",
    schedule: "3 Live Classes / Week",
    projectsCount: "120+ Most-Asked Problems + Mock Interviews",
    accent: "#3b82f6",
    accentSoft: "rgba(59, 130, 246, 0.14)",
    iconLabel: "DSA",
    summary:
      "Get interview ready, step by step. Instead of memorising hundreds of problems, learn the handful of patterns that top companies ask again and again — so you can recognise any new question and solve it with confidence.",
    highlights: [
      "Most-asked interview patterns, explained simply",
      "Two Pointers, Sliding Window, Hashing & Binary Search",
      "Spot the pattern → write the solution in minutes",
      "Live mock interviews with honest, actionable feedback",
    ],
    projects: [
      "Personal Pattern Cheat-Sheet you build as you learn",
      "Top 120 Most-Asked Interview Questions — solved & explained",
      "Timed Mock Interview Rounds with feedback reports",
    ],
    syllabus: [
      {
        week: "Weeks 1–2",
        title: "Problem-Solving Basics",
        topics: "How to read a question, think out loud, dry-run your code & judge how fast your solution is.",
      },
      {
        week: "Weeks 3–5",
        title: "Most-Asked Array & String Patterns",
        topics: "Two pointers, sliding window, prefix sums & frequency counting with hash maps.",
      },
      {
        week: "Weeks 6–8",
        title: "Searching, Sorting & Smart Tricks",
        topics: "Binary search patterns, sorting-based tricks, stacks for matching problems & simple recursion.",
      },
      {
        week: "Weeks 9–12",
        title: "Interview Sprint & Mock Rounds",
        topics: "Mixed-pattern practice, company-style question sets, timed mocks & interview communication tips.",
      },
    ],
  },
  {
    id: "python",
    title: "Python Zero-to-Builder",
    tagline: "Clean syntax, automation, APIs & strong programming logic.",
    category: "foundations",
    level: "Absolute Beginner Friendly",
    duration: "10 Weeks",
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
        week: "Weeks 3–5",
        title: "Pythonic Patterns & OOP",
        topics: "List/dict comprehensions, file I/O, error handling, classes & dataclasses.",
      },
      {
        week: "Weeks 6–7",
        title: "Automation & External APIs",
        topics: "Virtualenvs, pip, requests, web scraping basics, task automation scripts.",
      },
      {
        week: "Weeks 8–10",
        title: "Backend APIs with FastAPI",
        topics: "Pydantic validation, routing, SQLite CRUD, packaging & Git workflow.",
      },
    ],
  },
  {
    id: "fullstack",
    title: "Full-Stack Web Development",
    tagline: "JavaScript, React.js & Node.js — build and deploy complete web apps end to end.",
    category: "web",
    level: "Beginner → Job Ready",
    duration: "24 Weeks",
    schedule: "3 Live Classes / Week",
    projectsCount: "6 Full-Stack Projects",
    accent: "#06b6d4",
    accentSoft: "rgba(6, 182, 212, 0.14)",
    iconLabel: "WEB",
    summary:
      "One complete path from your first line of JavaScript to shipping full-stack apps. Learn modern JavaScript, build fast interfaces with React.js, power them with Node.js & Express APIs and a real database, then deploy it all live.",
    highlights: [
      "Modern JavaScript: closures, async/await & the DOM",
      "React.js: components, hooks, routing & API state",
      "Node.js & Express: REST APIs, auth & databases",
      "Deploy complete apps & build a job-ready portfolio",
    ],
    projects: [
      "Interactive Kanban Productivity Board (JavaScript)",
      "E-Commerce Storefront with Cart & Filters (React.js)",
      "Auth-Protected REST API with MongoDB (Node.js)",
      "Full-Stack Capstone App — deployed live",
    ],
    syllabus: [
      {
        week: "Weeks 1–6",
        title: "Modern JavaScript Foundations",
        topics: "ES6+ syntax, closures, array methods, DOM & events, Promises, async/await & Fetch API.",
      },
      {
        week: "Weeks 7–12",
        title: "React.js Frontend",
        topics: "Components, props & state, hooks, custom hooks, React Router, forms & data fetching.",
      },
      {
        week: "Weeks 13–18",
        title: "Node.js & Express Backend",
        topics: "Express routing, middleware, REST API design, MongoDB/PostgreSQL, JWT auth & validation.",
      },
      {
        week: "Weeks 19–24",
        title: "Full-Stack Integration & Deployment",
        topics: "Connecting React to your API, auth flows, Git workflow, deployment & portfolio capstone.",
      },
    ],
  },
  {
    id: "java",
    title: "Java Backend with Hibernate",
    tagline: "Core Java, SQL & Hibernate ORM — the backend stack enterprises hire for.",
    category: "java",
    level: "Beginner → Intermediate",
    duration: "14 Weeks",
    schedule: "3 Live Classes / Week",
    projectsCount: "4 Backend Projects",
    accent: "#ef4444",
    accentSoft: "rgba(239, 68, 68, 0.14)",
    iconLabel: "JAVA",
    summary:
      "Learn Java the right way — strong OOP fundamentals, collections and clean code — then connect your programs to real databases with SQL, JDBC and Hibernate to build solid backend applications.",
    highlights: [
      "Core Java & Object-Oriented Programming",
      "Collections, exception handling & Java 8 streams",
      "SQL, JDBC & relational database design",
      "Hibernate ORM: entities, mappings & HQL",
    ],
    projects: [
      "Student Management System (Core Java + OOP)",
      "Bank Account App with JDBC & MySQL",
      "Library Management System with Hibernate",
    ],
    syllabus: [
      {
        week: "Weeks 1–5",
        title: "Core Java & OOP",
        topics: "Syntax, control flow, methods, classes & objects, inheritance, polymorphism, interfaces.",
      },
      {
        week: "Weeks 6–8",
        title: "Collections & Clean Java",
        topics: "ArrayList, HashMap & Set, exception handling, file I/O, Java 8 lambdas & streams.",
      },
      {
        week: "Weeks 9–10",
        title: "SQL & JDBC",
        topics: "Tables, joins & queries in MySQL, connecting Java with JDBC, CRUD operations.",
      },
      {
        week: "Weeks 11–14",
        title: "Hibernate ORM & Capstone",
        topics: "Entities & annotations, one-to-many / many-to-many mappings, HQL, sessions & a capstone project.",
      },
    ],
  },
];

export const FAQS = [
  {
    q: "I have zero coding experience. Which course should I start with?",
    a: "Start with Python Zero-to-Builder if you want the gentlest, fastest start into programming and automation, or Interview-Ready DSA if you know basic syntax and want to crack coding interviews with the most-asked patterns!",
  },
  {
    q: "Are these pre-recorded videos or live classes?",
    a: "100% live, interactive classes in batches. You write code alongside me, share your screen when stuck, and get real-time feedback. Every session is also recorded so you can revise anytime.",
  },
  {
    q: "What does the Full-Stack Web Development course cover?",
    a: "Everything you need to build complete web apps: modern JavaScript first, then React.js for the frontend and Node.js & Express for the backend APIs and databases — all in one connected path of about 24 weeks.",
  },
  {
    q: "Should I pick Full-Stack Web Development or Java Backend with Hibernate?",
    a: "Choose Full-Stack if you want to build and ship complete websites and apps. Choose Java with Hibernate if you're aiming for enterprise backend roles or campus placements where Java is the main language. Not sure? We'll help you decide on the free demo call.",
  },
  {
    q: "Will every course finish in exactly the listed number of weeks?",
    a: "The listed weeks are a close estimate. The actual length may vary based on how the batch progresses: if a topic needs more time, we take it rather than rush ahead, so nobody is left behind.",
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

/**
 * Course fees in INR, keyed by course id. Edit prices here.
 * `featured` highlights one card as the most popular track.
 */
export const PRICING = {
  plans: [
    { courseId: "python", batch: 4999 },
    { courseId: "dsa", batch: 6999 },
    { courseId: "java", batch: 6999 },
    { courseId: "fullstack", batch: 11999, featured: true },
  ],
  bundle: {
    title: "Placement Combo",
    courseIds: ["dsa", "fullstack"],
    batch: 15999,
  },
  // Monthly instalments offered for any course priced at or above this amount.
  instalmentsFrom: 9000,
  instalmentCount: 3,
  // Length of one live class, in hours.
  classHours: 1,
};
