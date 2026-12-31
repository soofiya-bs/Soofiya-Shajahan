export interface Article {
  title: string;
  summary: string;
  /** ISO date */
  date: string;
  /** The first link is the main one. */
  links: { site: "Medium" | "LinkedIn"; href: string }[];
}

/** Newest first. */
export const articles: Article[] = [
  {
    title: "How to Build Your First LLM Eval Set in an Afternoon",
    summary: "How to test an AI feature with 50 examples, a grader and a pass mark.",
    date: "2026-12-27",
    links: [{ site: "LinkedIn", href: "https://www.linkedin.com/pulse/how-build-your-first-llm-eval-set-afternoon-soofiya-binth-shajahan-b-rvahc/" }],
  },
  {
    title: "Not Every Application Needs AI",
    summary: "Check whether the problem needs a model before you add one. Sometimes a few plain rules do the job better.",
    date: "2026-12-26",
    links: [
      { site: "Medium", href: "https://medium.com/@soofiyabs/not-every-application-needs-ai-82aed00e2784" },
      { site: "LinkedIn", href: "https://www.linkedin.com/pulse/every-application-needs-ai-soofiya-binth-shajahan-b-dslpc/" },
    ],
  },
  {
    title: "Building Your Personal Brand on LinkedIn as an Applied AI Engineer",
    summary: "How to turn what you learn and build into useful posts.",
    date: "2026-10-29",
    links: [{ site: "Medium", href: "https://medium.com/@soofiyabs/building-your-personal-brand-on-linkedin-as-an-applied-ai-engineer-0c961dae8c71" }],
  },
  {
    title: "What Is Docker? The Real Problem It Solves for Applied AI Engineers",
    summary: "Why an AI project works on your laptop but not on a friend's, and how Docker fixes that.",
    date: "2026-10-06",
    links: [{ site: "Medium", href: "https://medium.com/@soofiyabs/what-is-docker-the-real-problem-it-solves-for-applied-ai-engineers-34ec19ea12b8" }],
  },
  {
    title: "What is Agentic AI and AI Agents?",
    summary: "The difference between one AI agent and an agentic system, with everyday examples.",
    date: "2026-08-26",
    links: [{ site: "Medium", href: "https://medium.com/@soofiyabs/what-is-agentic-ai-and-ai-agents-33646fbecf87" }],
  },
  {
    title: "How to Self-Learn Coding Properly (Without Falling into Tutorial Hell)",
    summary: "A simple way to go from watching tutorials to building projects on your own.",
    date: "2026-01-01",
    links: [{ site: "LinkedIn", href: "https://www.linkedin.com/pulse/how-self-learn-coding-properly-without-falling-hell-binth-shajahan-b-kllpf/" }],
  },
];

export const articleDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
