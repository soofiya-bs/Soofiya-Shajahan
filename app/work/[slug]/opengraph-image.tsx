import { caseProjects, findCase } from "@/content/projects";
import { site } from "@/content/site";
import { ogImage, ogSize } from "@/lib/og";

export const alt = `Case study by ${site.name}`;
export const size = ogSize;
export const contentType = "image/png";
export const dynamicParams = false;
export const generateStaticParams = () => caseProjects.map((p) => ({ slug: p.caseStudy.slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const project = findCase((await params).slug);
  return ogImage(project?.name ?? site.title, project?.result ?? site.role);
}
