import Image from "next/image";
import Link from "next/link";
import { caseProjects, moreProjects, type Screenshot } from "@/content/projects";
import { ProjectFilter } from "./ProjectFilter";
import { Arrow, tints } from "./ui";

function Shot({ image }: { image: Screenshot }) {
  return (
    <Image {...image} alt={image.alt} sizes="(min-width: 1264px) 365px, (min-width: 1024px) 30vw, (min-width: 576px) 516px, 90vw" className="aspect-[2/1] w-full rounded-[18px] border border-line object-cover object-top" />
  );
}

export function Projects() {
  return (
    <ProjectFilter>
      <ul className="mx-auto grid max-w-[540px] gap-6 lg:max-w-none lg:grid-cols-3">
        {caseProjects.map((p) => (
          <li key={p.id} data-tags={p.tags.join(" ")} className="relative flex flex-col rounded-[28px] border border-line bg-white p-3 transition-shadow hover:shadow-[0_18px_40px_-24px_#252238aa]">
            <Shot image={p.image} />
            <div className="flex flex-1 flex-col items-start p-3 pt-5 text-body">
              <p className="text-[15px] font-semibold text-violet">{p.result}</p>
              <h3 className="mt-1 mb-2.5 text-[22px] leading-tight text-ink">{p.name}</h3>
              <p>{p.text}</p>
              <ul className="my-4 grid gap-1.5 text-[15.5px] font-medium text-ink">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-2.5">
                    <svg viewBox="0 0 20 20" className="mt-0.5 size-5 shrink-0" aria-hidden="true"><rect width="20" height="20" rx="7" className="fill-mint" /><path d="M6 10.500l2.700 2.700L14 7.500" fill="none" stroke="#252238" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    {h}
                  </li>
                ))}
              </ul>
              <p className="mb-4 font-mono text-[13px] leading-relaxed">{p.stack.join(", ")}</p>
              <Link prefetch={false} href={`/work/${p.caseStudy.slug}`} className="mt-auto inline-flex min-h-11 items-center gap-2.5 font-semibold text-ink after:absolute after:inset-0 after:rounded-[28px]">
                Read the case study<span className="sr-only"> on {p.name}</span>
                <Arrow className="size-6.5 bg-ink text-white" />
              </Link>
            </div>
          </li>
        ))}
      </ul>
      <ul className="mx-auto mt-6 grid max-w-[540px] gap-6 lg:max-w-none lg:grid-cols-3">
        {moreProjects.map((p) => (
          <li key={p.id} data-tags={p.tags.join(" ")} className={`flex flex-col rounded-[28px] p-3 text-soft ${tints[p.tint]}`}>
            <Shot image={p.image} />
            <div className="flex flex-1 flex-col items-start p-3 pt-5">
            <p className="text-[15px] font-semibold text-violet-deep">{p.result}</p>
            <h3 className="mt-1 mb-2.5 text-[22px] leading-tight text-ink">{p.name}</h3>
            <p>{p.text}</p>
            {p.highlights.length > 0 && <p className="mt-2.5 font-medium text-ink">{p.highlights.join(". ")}.</p>}
            {p.stack.length > 0 && <p className="mt-3 font-mono text-[13px]">{p.stack.join(", ")}</p>}
            {p.link && <a href={p.link.href} className="mt-3 inline-flex min-h-11 items-center font-semibold text-ink underline decoration-2 underline-offset-4">{p.link.label}</a>}
            </div>
          </li>
        ))}
      </ul>
    </ProjectFilter>
  );
}
