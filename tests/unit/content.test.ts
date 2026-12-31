import { describe, expect, it } from "vitest";
import * as home from "@/content/home";
import { caseProjects, projects } from "@/content/projects";
import { site } from "@/content/site";

const everything = JSON.stringify({ home, projects, site });

describe("content rules", () => {
  it("has six projects and three case studies with three decisions each", () => {
    expect(projects).toHaveLength(6);
    expect(caseProjects.map((p) => p.caseStudy.decisions.length)).toEqual([3, 3, 3]);
  });
  it("keeps Evermi in development", () => expect(projects.find((p) => p.id === "evermi")?.result).toBe("In development"));
  it("has no phone number", () => expect(everything).not.toMatch(/(\+91|\+971|\b\d{10}\b)/));
  it("avoids banned words and placeholders", () => expect(everything).not.toMatch(/passionate|cutting-edge|lorem|TODO|TBD/i));
  it("doesn't say where in India Soofiya is from", () => expect(everything.replace("SCOLE Kerala", "")).not.toMatch(/kerala|kochi/i));
});
