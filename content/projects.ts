export type Tint = "lav" | "mint" | "peach" | "sky" | "butter";
export type Tag = "ai" | "fullstack" | "education";

export interface DiagramColumn {
  title: string;
  tint: Tint;
  items: string[];
}

export interface Decision {
  choice: string;
  alternative: string;
  tradeoff: string;
}

export interface CaseStudy {
  slug: string;
  summary: string;
  problem: string;
  diagram: { description: string; columns: DiagramColumn[] };
  decisions: Decision[];
  safeguardsTitle: string;
  safeguards: string[];
  /** Hidden until Soofiya writes it. */
  improveNext?: string[];
}

/** Real screens only, with nobody's personal details in them. */
export interface Screenshot {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  id: string;
  name: string;
  result: string;
  text: string;
  tags: Tag[];
  tint: Tint;
  highlights: string[];
  stack: string[];
  link?: { label: string; href: string };
  image: Screenshot;
  caseStudy?: CaseStudy;
}

export const projects: Project[] = [
  {
    id: "placement",
    image: { src: "/apps/placement.jpg", alt: "Placement dashboard with the share of students placed, offers, median package and a chart by branch", width: 800, height: 488 },
    name: "AI Campus Placement Platform",
    result: "Used by three colleges",
    text: "Drafts job forms, reviews resumes and runs mock interviews that follow up on each student's answers.",
    tags: ["ai", "fullstack", "education"],
    tint: "lav",
    highlights: ["Every AI output is validated", "Prompt-injection defences", "Data isolated for each college"],
    stack: ["Claude API", "TypeScript", "NestJS", "Next.js", "PostgreSQL"],
    caseStudy: {
      slug: "campus-placement",
      summary: "A placement platform where AI does the typing, plain code decides who is eligible, and an officer checks the result.",
      problem:
        "Placement officers have to turn each job description into a form and work out which students are eligible. Students need feedback on their resumes and a way to practise interviews.",
      diagram: {
        description:
          "Officers and students use a Next.js app. It calls a NestJS API that handles role-based access, eligibility in plain code, a retrying job queue and checks on AI output. The API uses the Claude API and a PostgreSQL database isolated for each college.",
        columns: [
          { title: "Next.js app", tint: "sky", items: ["Officer checks the form", "Student gets resume review", "Student does mock interview"] },
          { title: "NestJS API", tint: "lav", items: ["Role-based access", "Eligibility in plain code", "Retrying job queue", "AI output validation"] },
          { title: "Services", tint: "mint", items: ["Claude API", "PostgreSQL, isolated by college"] },
        ],
      },
      decisions: [
        {
          choice: "Plain code decides who is eligible.",
          alternative: "Asking the AI to judge each student.",
          tradeoff: "Code is faster, cheaper and gives the same answer every time, but each new kind of rule has to be written by hand.",
        },
        {
          choice: "An officer checks the AI's form before it is used.",
          alternative: "Publishing the form automatically.",
          tradeoff: "Mistakes are caught before students see them, but the officer still spends a little time on every job.",
        },
        {
          choice: "The database keeps each college's data apart.",
          alternative: "Filtering by college in the application code only.",
          tradeoff: "A forgotten filter can't leak another college's data, but every query has to know which college it is for.",
        },
      ],
      safeguardsTitle: "Security and reliability",
      safeguards: [
        "AI outputs are validated before the platform uses them",
        "Prompt-injection defences around text from job descriptions and resumes",
        "Failed AI jobs are retried through a queue",
        "Usage limits keep AI costs under control",
        "Role-based access, with data isolated for each college in the database",
      ],
    },
  },
  {
    id: "academic-manager",
    image: { src: "/apps/academic-manager.jpg", alt: "Sign-in page of the Skillage Assessment Tracker", width: 1078, height: 486 },
    name: "Skillage Academic Manager",
    result: "Used by about 600 people",
    text: "Assigns and grades work, builds timetables with clash detection and answers staff questions by voice.",
    tags: ["ai", "fullstack", "education"],
    tint: "butter",
    highlights: ["Role-based access for six roles", "CSRF protection and strict CSP", "Tested for 5,000 people"],
    stack: ["FastAPI", "React", "TypeScript", "PostgreSQL", "Claude"],
    link: { label: "Live, sign-in required", href: "https://skillage-assessment-tracker.vercel.app/" },
    caseStudy: {
      slug: "academic-manager",
      summary: "One place for Skillage Academy to assign, grade and rank student work, plan timetables and spot students who need help.",
      problem:
        "Academy staff have to assign, grade and rank student work, and plan timetables without clashes. They also need to see which students are at risk.",
      diagram: {
        description:
          "Staff and students use a React app that installs on a phone. It calls a FastAPI service that limits logins, checks sessions and roles, and caches scores for each batch. The service uses PostgreSQL, an audit log and Claude for voice questions.",
        columns: [
          { title: "React app", tint: "sky", items: ["Six roles", "Installs on a phone", "Staff ask by voice"] },
          { title: "FastAPI service", tint: "lav", items: ["Login rate limiting", "Session and CSRF checks", "Role-based access", "Scores cached per batch"] },
          { title: "Services", tint: "mint", items: ["PostgreSQL", "Audit log", "Claude"] },
        ],
      },
      decisions: [
        {
          choice: "Sessions live in httpOnly cookies.",
          alternative: "Keeping a token in browser storage.",
          tradeoff: "Scripts on the page can't read the session, but every change then needs CSRF protection.",
        },
        {
          choice: "Scores are cached for each batch.",
          alternative: "Working out every score each time a page opens.",
          tradeoff: "Pages have less to work out, but the cached scores must be refreshed when a grade changes.",
        },
        {
          choice: "One web app that installs on a phone.",
          alternative: "Separate Android and iPhone apps.",
          tradeoff: "There is one codebase to maintain, but less access to phone features than a native app has.",
        },
      ],
      safeguardsTitle: "Security and testing",
      safeguards: [
        "Tested for 5,000 people",
        "Role-based access for six roles",
        "httpOnly session cookies with CSRF protection",
        "Login rate limiting and hashed passwords",
        "Audit log and a strict Content-Security-Policy",
      ],
    },
  },
  {
    id: "qr-attendance",
    image: { src: "/apps/qr-attendance.jpg", alt: "Home page of the attendance platform, with the heading Attendance that takes itself", width: 1068, height: 472 },
    name: "QR Attendance Platform",
    result: "Used by three colleges",
    text: "Codes change every 15 seconds. Forged or expired scans are refused.",
    tags: ["fullstack", "education"],
    tint: "sky",
    highlights: ["Every scan cryptographically signed", "Row-level security in PostgreSQL", "99 rules and API tests"],
    stack: ["TypeScript", "Next.js", "Fastify", "PostgreSQL", "Redis"],
    caseStudy: {
      slug: "qr-attendance",
      summary: "Attendance by QR code, where each code works for 15 seconds and every scan is signed.",
      problem:
        "If a QR code never changes, a photo of it lets someone mark attendance without being in the room. When several colleges share one platform, each one's data also has to stay apart.",
      diagram: {
        description:
          "A student's phone signs each scan and sends it to a Fastify API. The API checks that the code is genuine, that it is still current, and that the scan came from the student's own phone. The data layer has PostgreSQL with row-level security, Redis and a protected audit log.",
        columns: [
          { title: "Student's phone", tint: "sky", items: ["One phone per student", "Signs every scan"] },
          { title: "Fastify API", tint: "lav", items: ["1. Is the code genuine?", "2. Is it still current?", "3. Is it the student's phone?"] },
          { title: "Data", tint: "mint", items: ["PostgreSQL, row-level security", "Redis", "Protected audit log"] },
        ],
      },
      decisions: [
        {
          choice: "The code changes every 15 seconds and is signed.",
          alternative: "One printed code for each class.",
          tradeoff: "A shared photo soon stops working, but the class needs a screen and students must scan promptly.",
        },
        {
          choice: "PostgreSQL row-level security separates institutions.",
          alternative: "Filtering by institution in the application code only.",
          tradeoff: "The database refuses the wrong rows even if the code has a bug, but queries are harder to debug.",
        },
        {
          choice: "Each student is tied to one phone.",
          alternative: "Letting students sign in from any device.",
          tradeoff: "It is harder to scan for a friend, but a student who changes phone needs help from staff.",
        },
      ],
      safeguardsTitle: "Security and testing",
      safeguards: [
        "500 simultaneous scans handled in 7 to 9 seconds in a local test",
        "99 rules and API tests",
        "8 end-to-end browser journeys",
        "Every scan is cryptographically signed",
        "Argon2id password hashing and a protected audit log",
      ],
    },
  },
  {
    id: "student-feedback",
    image: { src: "/apps/student-feedback.jpg", alt: "Sign-in page of the Skillage Feedback Quality Record", width: 1068, height: 474 },
    name: "AI Student Feedback Platform",
    result: "Used by about 450 people",
    text: "Turned a paper form into an online system with AI-written reports, voice questions and Excel export. The app calculates the scores and the AI only explains them.",
    tags: ["ai", "fullstack", "education"],
    tint: "peach",
    highlights: ["Saved student names are never sent to the AI"],
    stack: [],
  },
  {
    id: "resume-ai",
    image: { src: "/apps/resume-ai.jpg", alt: "ResumeAI page for uploading a resume and adding a job description", width: 1062, height: 500 },
    name: "ResumeAI",
    result: "Live, with 30 automated tests",
    text: "Scores resumes and finds missing job keywords. Every AI response is validated with Pydantic, and resume text is treated as untrusted input.",
    tags: ["ai", "fullstack"],
    tint: "butter",
    highlights: ["Rate limiting keeps costs down"],
    stack: ["FastAPI", "React", "OpenAI API"],
    link: { label: "Try ResumeAI", href: "https://resumeai-soofiya.vercel.app/" },
  },
  {
    id: "evermi",
    image: { src: "/apps/evermi.jpg", alt: "Evermi shop home page with Mia, the voice assistant, listening", width: 1074, height: 482 },
    name: "Evermi",
    result: "In development",
    text: "I'm guiding delivery of a custom shop for a startup. Mia, its voice and text assistant, recommends only from approved catalog data.",
    tags: ["ai", "fullstack"],
    tint: "mint",
    highlights: [],
    stack: [],
  },
];

export type CaseProject = Project & { caseStudy: CaseStudy };
export const caseProjects = projects.filter((p): p is CaseProject => Boolean(p.caseStudy));
export const moreProjects = projects.filter((p) => !p.caseStudy);
export const findCase = (slug: string) => caseProjects.find((p) => p.caseStudy.slug === slug);
