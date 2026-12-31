import { describe, expect, it } from "vitest";
import { articles } from "@/content/articles";
import * as home from "@/content/home";
import { caseProjects, projects } from "@/content/projects";
import { site } from "@/content/site";

const everything = JSON.stringify({ articles, home, projects, site });

describe("content rules", () => {
  it("has six projects and three case studies with three decisions each", () => {
    expect(projects).toHaveLength(6);
    expect(caseProjects.map((p) => p.caseStudy.decisions.length)).toEqual([3, 3, 3]);
  });
  it("keeps Evermi in development", () => expect(projects.find((p) => p.id === "evermi")?.result).toBe("In development"));
  it("lists articles newest first, linking to Medium or LinkedIn", () => {
    const dates = articles.map((a) => a.date);
    expect(dates).toEqual([...dates].sort().reverse());
    for (const a of articles) expect(["medium.com", "www.linkedin.com"]).toContain(new URL(a.href).hostname);
  });
  it("has no phone number", () => expect(everything).not.toMatch(/(\+91|\+971|\b\d{10}\b)/));
  it("avoids banned words and placeholders", () => expect(everything).not.toMatch(/passionate|cutting-edge|lorem|TODO|TBD/i));
  it("doesn't say where in India Soofiya is from", () => expect(everything.replace("SCOLE Kerala", "")).not.toMatch(/kerala|kochi/i));
});
