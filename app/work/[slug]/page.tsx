import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Diagram } from "@/components/Diagram";
import { Arrow, tints } from "@/components/ui";
import { caseProjects, findCase } from "@/content/projects";

export const dynamicParams = false;
export const generateStaticParams = () => caseProjects.map((p) => ({ slug: p.caseStudy.slug }));

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const project = findCase((await params).slug);
  if (!project) return {};
  const description = project.caseStudy.summary;
  return { title: project.name, description, openGraph: { type: "article", title: project.name, description } };
}

const heading = "text-[clamp(1.75rem,3.4vw,2.5rem)] leading-tight font-bold";

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const project = findCase((await params).slug);
  if (!project) notFound();
  const study = project.caseStudy;
  const next = caseProjects[(caseProjects.indexOf(project) + 1) % caseProjects.length];

  return (
    <article className="wrap space-y-16 pt-28 sm:space-y-22 sm:pt-34">
      <header className={`rounded-[32px] p-6 sm:p-12 ${tints[project.tint]}`}>
        <p className="font-semibold text-violet-deep">{project.result}</p>
        <h1 className="mt-2 text-[clamp(2.1rem,5.4vw,4.25rem)] leading-[1.05] font-bold">{project.name}</h1>
        <p className="mt-5 max-w-3xl text-xl text-pretty text-soft">{study.summary}</p>
        <p className="mt-6 font-mono text-[15px] leading-relaxed">{project.stack.join(", ")}</p>
        {project.link && <a href={project.link.href} className="mt-4 inline-flex min-h-11 items-center font-semibold underline decoration-2 underline-offset-4">{project.link.label}</a>}
      </header>

      <section aria-labelledby="problem">
        <h2 id="problem" className={heading}>The problem</h2>
        <p className="mt-4 max-w-3xl text-xl text-pretty text-soft">{study.problem}</p>
      </section>

      <section aria-labelledby="architecture">
        <h2 id="architecture" className={`${heading} mb-8`}>How it fits together</h2>
        <Diagram id={project.id} title={`Architecture of ${project.name}`} description={study.diagram.description} columns={study.diagram.columns} />
      </section>

      <section aria-labelledby="decisions">
        <h2 id="decisions" className={heading}>Three engineering decisions</h2>
        <ol className="mt-6 border-t border-line">
          {study.decisions.map((d) => (
            <li key={d.choice} className="grid gap-x-10 gap-y-4 border-b border-line py-7 lg:grid-cols-[1fr_1.2fr]">
              <h3 className="text-2xl leading-snug">{d.choice}</h3>
              <dl className="grid gap-3 text-[17px]">
                <div><dt className="font-semibold text-violet">Instead of</dt><dd>{d.alternative}</dd></div>
                <div><dt className="font-semibold text-violet">The trade-off</dt><dd>{d.tradeoff}</dd></div>
              </dl>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="safeguards">
        <h2 id="safeguards" className={heading}>{study.safeguardsTitle}</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {study.safeguards.map((s) => <li key={s} className="rounded-2xl border border-line bg-white px-5 py-4 text-[17px] font-medium">{s}</li>)}
        </ul>
      </section>

      {study.improveNext && (
        <section aria-labelledby="next">
          <h2 id="next" className={heading}>What I&apos;d improve next</h2>
          <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-6 text-lg">{study.improveNext.map((i) => <li key={i}>{i}</li>)}</ul>
        </section>
      )}

      {study.screenshots && (
        <section aria-labelledby="screens">
          <h2 id="screens" className={`${heading} mb-6`}>Screenshots</h2>
          <div className="grid gap-6 sm:grid-cols-2">{study.screenshots.map((s) => <Image key={s.src} {...s} alt={s.alt} sizes="(min-width: 640px) 50vw, 100vw" className="h-auto w-full rounded-2xl border border-line" />)}</div>
        </section>
      )}

      <nav aria-label="More case studies" className="flex flex-wrap justify-between gap-4 font-semibold">
        <Link prefetch={false} href="/#work" className="inline-flex min-h-11 items-center underline decoration-2 underline-offset-4">All work</Link>
        {next && <Link prefetch={false} href={`/work/${next.caseStudy.slug}`} className="inline-flex min-h-11 items-center gap-2.5">Next: {next.name} <Arrow className="size-6.5 bg-ink text-white" /></Link>}
      </nav>
    </article>
  );
}
