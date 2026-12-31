import type { MetadataRoute } from "next";
import { caseProjects } from "@/content/projects";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...caseProjects.map((p) => `/work/${p.caseStudy.slug}`)].map((path) => ({ url: `${site.url}${path}` }));
}
