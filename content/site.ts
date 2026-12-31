/** Your own domain if it is set, otherwise the production address Vercel gives the project. */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const url = process.env.NEXT_PUBLIC_SITE_URL || (vercelHost ? `https://${vercelHost}` : "http://localhost:3000");

export const site = {
  name: "Soofiya Shajahan",
  role: "AI Engineer",
  url,
  title: "Soofiya Shajahan, AI Engineer",
  description:
    "AI Engineer open to roles in the UAE. I build AI tools with 2,000+ users, and the security and testing to match.",
  email: "soofiyashajahan@gmail.com",
  linkedin: "https://www.linkedin.com/in/soofiya-binth-shajahan",
  instagram: "https://www.instagram.com/soofiya.bs/",
  medium: "https://medium.com/@soofiyabs",
  /** Set this to show the GitHub links. Hidden while undefined. */
  github: undefined as string | undefined,
  status: "Open to AI Engineer roles in the UAE",
  intro:
    "I'm Soofiya Shajahan, an AI Engineer. My products save time for 2,000+ people.",
};

export const nav = [
  { label: "Work", href: "/#work" },
  { label: "How I build", href: "/#how" },
  { label: "Experience", href: "/#experience" },
  { label: "About", href: "/#about" },
  { label: "Articles", href: "/#articles" },
  { label: "Contact", href: "/#contact" },
] as const;
