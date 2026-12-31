import { articles } from "@/content/articles";
import { about, choices, experience, skills, stats, steps } from "@/content/home";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export interface Source {
  id: string;
  label: string;
  href: string;
  text: string;
}

/** Everything the assistant may use. It is built from the same files as the pages. */
export const sources: Source[] = [
  { id: "intro", label: "Introduction", href: "/", text: `${site.intro} ${site.status}. Moving to the UAE.` },
  { id: "contact", label: "Contact", href: "/#contact", text: `Email ${site.email}. LinkedIn ${site.linkedin}. Instagram ${site.instagram}. Medium ${site.medium}.` },
  { id: "numbers", label: "Results", href: "/#results", text: stats.map((s) => `${s.value}: ${s.text}`).join(". ") },
  { id: "how", label: "How I build", href: "/#how", text: [...steps.map((s) => s.text), ...choices.map((c) => `${c.title} (${c.project}): ${c.text}`)].join(". ") },
  { id: "skills", label: "Skills", href: "/#skills", text: skills.map((s) => `${s.group}: ${s.items}. Used in: ${s.where}`).join(". ") },
  { id: "experience", label: "Experience", href: "/#experience", text: experience.map((e) => `${e.when}: ${e.role}, ${e.place}. ${e.text ?? ""}`).join(" ") },
  { id: "articles", label: "Articles", href: "/#articles", text: articles.map((a) => `"${a.title}" (${a.date}, ${a.links.map((l) => l.site).join(" and ")}): ${a.summary}`).join(" ") },
  { id: "about", label: "About", href: "/#about", text: [about.lead, ...about.body, ...about.education.map((e) => `${e.title}, ${e.detail}`), ...about.certificates.map((c) => `Certificate: ${c.title}, ${c.detail}`)].join(" ") },
  ...projects.map((p) => {
    const study = p.caseStudy;
    const parts = [`${p.result}. ${p.text}`, p.highlights.join(". "), p.stack.length ? `Stack: ${p.stack.join(", ")}` : ""];
    if (p.link) parts.push(`${p.link.label}: ${p.link.href}`);
    if (study) {
      parts.push(study.summary, study.problem, study.diagram.description, study.safeguards.join(". "));
      parts.push(...study.decisions.map((d) => `Decision: ${d.choice} Instead of: ${d.alternative} Trade-off: ${d.tradeoff}`));
    }
    return { id: p.id, label: p.name, href: study ? `/work/${study.slug}` : "/#work", text: parts.filter(Boolean).join(" ") };
  }),
];
