import type { Tint } from "./projects";

export const stats: { value: string; text: string; tint: Tint }[] = [
  { value: "600", text: "About 600 people use Skillage Academic Manager", tint: "butter" },
  { value: "450", text: "About 450 people use the Student Feedback Platform", tint: "peach" },
  { value: "3", text: "colleges use my platforms", tint: "sky" },
  { value: "500", text: "simultaneous QR scans handled in a local test", tint: "mint" },
];

export const technologies = [
  "Python", "TypeScript", "FastAPI", "NestJS", "Next.js", "React", "PostgreSQL", "Redis", "Claude API", "OpenAI API",
];

export const steps: { text: string; tint: Tint }[] = [
  { text: "Find where people lose hours", tint: "lav" },
  { text: "Decide where AI helps and where plain code is better", tint: "mint" },
  { text: "Build it with typed, validated AI outputs", tint: "peach" },
  { text: "Secure and test it", tint: "sky" },
  { text: "Keep a person in charge of decisions that matter", tint: "butter" },
  { text: "Train the team to use it", tint: "lav" },
];

export const choices: { title: string; text: string; project: string; tint: Tint }[] = [
  { title: "Security", text: "Row-level security keeps each institution's data apart. Passwords are hashed with Argon2id, and every scan is signed.", project: "QR Attendance Platform", tint: "lav" },
  { title: "AI with limits", text: "AI outputs are validated before use. Plain code, not AI, decides who is eligible, so the answer is the same every time.", project: "AI Campus Placement Platform", tint: "mint" },
  { title: "Privacy", text: "The app calculates the scores and the AI only explains them. Saved student names are never sent to the AI.", project: "AI Student Feedback Platform", tint: "peach" },
  { title: "Reliability", text: "AI jobs run through a queue that retries when something fails, with usage limits on top.", project: "AI Campus Placement Platform", tint: "sky" },
];

export const skills: { group: string; items: string; where: string }[] = [
  { group: "AI", items: "Claude API, OpenAI API, validated outputs, prompt-injection defences, voice assistants", where: "Placement Platform, ResumeAI, Academic Manager" },
  { group: "Backend", items: "Python, FastAPI, NestJS, Fastify, REST APIs, role-based access", where: "All three main platforms" },
  { group: "Frontend", items: "TypeScript, React, Next.js, Tailwind CSS, installable web apps", where: "All three main platforms, ResumeAI" },
  { group: "Data", items: "PostgreSQL, Redis, row-level security", where: "QR Attendance Platform" },
  { group: "Testing and deployment", items: "Pytest, Vitest, Playwright, Docker, Vercel", where: "QR Attendance Platform, ResumeAI" },
];

export const experience: { when: string; role: string; place: string; text?: string; tint: Tint }[] = [
  { when: "May 2026 to present", role: "AI Engineer", place: "SBS", text: "I turn client needs into technical plans, build AI features and Python backends, and review the team's work. I also lead the AI engineering mentoring program.", tint: "lav" },
  { when: "Jan to Jun 2026", role: "Lead of Technical and Growth", place: "CortexIntel, UK, remote", text: "I planned the technical work, coordinated delivery and trained the team on AI-assisted ways of working.", tint: "mint" },
  { when: "Aug 2025 to Feb 2026", role: "Business Development Executive", place: "Brototype", text: "I started as an intern and guided learners from first enquiry to enrolment. Part of the Best Admission Team of the Month.", tint: "peach" },
  { when: "Jun to Aug 2025", role: "AI and Python Trainer", place: "Cozmek", text: "I taught Python and the basics of AI to final-year electronics students through hands-on mini projects.", tint: "sky" },
  { when: "Jul 2024 to Jul 2025", role: "Full Stack Engineer", place: "SBS", tint: "butter" },
  { when: "Jul 2023 to Jun 2024", role: "Lead Lecturer", place: "Wadi Twaiba Girls Residential College", text: "I taught computer programming, computer science and mathematics, and trained students in full-stack development.", tint: "lav" },
];

export const about = {
  lead: "I start with one question: where are people losing hours to work that shouldn't need them?",
  body: [
    "Then I build AI where it helps, and simple software where it doesn't. A person stays in charge of the decisions that matter.",
    "I also teach. In 2026 I gave more than 30 talks, and I share AI engineering in Malayalam and English on Instagram.",
  ],
  education: [
    { title: "BS in Programming and Applications", detail: "IIT Madras, 2023 to 2029, CGPA 9.25 so far" },
    { title: "Diploma in Computer Application", detail: "SCOLE Kerala, 2020, distinction" },
  ],
  certificates: [
    { title: "Introduction to Generative AI", detail: "Google, 2026" },
    { title: "Claude 101", detail: "Anthropic, 2026" },
    { title: "Introduction to Claude Cowork", detail: "Anthropic, 2026" },
    { title: "Problem Solving", detail: "HackerRank, 2025" },
  ],
};
