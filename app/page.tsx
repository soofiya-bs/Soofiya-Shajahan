import { Cormorant_Garamond } from "next/font/google";
import Image from "next/image";
import { Articles } from "@/components/Articles";
import { AskForm } from "@/components/AskForm";
import { Projects } from "@/components/Projects";
import { QrDemo } from "@/components/QrDemo";
import { PrimaryLink, SecondaryLink, Section, tints } from "@/components/ui";
import { about, choices, experience, skills, stats, steps, technologies } from "@/content/home";
import { site } from "@/content/site";
import { evalResults, portraitSrc, resumeHref, speakingSrc } from "@/lib/assets";
import { assistantConfig } from "@/lib/assistant/config";
import { MAX_QUESTION } from "@/lib/assistant/limits";

// Only the hero uses this font, so only this page loads it.
const cormorant = Cormorant_Garamond({ subsets: ["latin"], style: "italic", weight: "500" });

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  email: `mailto:${site.email}`,
  sameAs: [site.linkedin, site.instagram, site.medium, site.github].filter(Boolean),
  knowsLanguage: ["en", "ml"],
};

export default function Home() {
  const resume = resumeHref();
  const portrait = portraitSrc();
  const speaking = speakingSrc();
  const evals = evalResults();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />

      <section aria-labelledby="hero-title" className={`wrap grid gap-4.5 pt-26 pb-6 sm:pt-30 lg:pt-24 ${portrait ? "sm:grid-cols-2 min-[70rem]:min-h-[min(100svh,50rem)] min-[70rem]:grid-cols-[1fr_250px_330px]" : "lg:min-h-[min(100svh,50rem)] lg:grid-cols-[1fr_390px]"}`}>
        <div className={`flex flex-col items-start justify-center pb-6 lg:pr-6 ${portrait ? "sm:col-span-2 min-[70rem]:col-span-1" : ""}`}>
          <p className="rounded-full bg-mint px-4.5 py-1.5 text-[14.5px] font-medium">{site.status}</p>
          <h1 id="hero-title" className="my-5 text-[clamp(2.15rem,10vw,5.25rem)] leading-[1.08] font-bold tracking-[-.04em] whitespace-nowrap lg:text-[clamp(3rem,min(5.1vw,11vh),4.5rem)]">
            <span className="block">I build AI tools </span>
            <span className="-ml-[.16em] block w-fit rounded-[.18em] bg-lav px-[.16em] pb-[.04em]">real people use </span>
            <span className={`${cormorant.className} block text-[1.16em] font-medium tracking-[-.025em] text-violet`}>to save time.</span>
          </h1>
          <p className="max-w-[30em] text-[17px] text-pretty text-body sm:text-lg">{site.intro}</p>
          <div className="mt-7 flex w-full flex-wrap gap-3">
            <PrimaryLink href="#work">See my work</PrimaryLink>
            {resume ? <SecondaryLink href={resume} download>Download resume</SecondaryLink> : <SecondaryLink href={`mailto:${site.email}`}>Email me</SecondaryLink>}
          </div>
          <ul className="mt-3 flex gap-6 text-[15px] font-medium text-body">
            <li><a href={site.linkedin} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-ink">LinkedIn</a></li>
            {site.github && <li><a href={site.github} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-ink">GitHub</a></li>}
            {resume && <li><a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-ink">Email</a></li>}
          </ul>
        </div>
        {portrait && (
          <div className="relative min-h-85 overflow-hidden rounded-[28px] bg-peach">
            <Image src={portrait} alt={`Portrait of ${site.name}`} fill preload sizes="(min-width: 1120px) 250px, (min-width: 640px) 50vw, 100vw" className="object-cover object-top" />
          </div>
        )}
        <div className="grid content-center gap-4.5">
          <QrDemo />
          <div className="rounded-[28px] bg-mint px-5.5 py-5">
            <p className="text-[42px] leading-none font-bold tracking-[-.05em]">99</p>
            <p className="mt-1.5 leading-snug font-medium">rules and API tests on the real platform, plus 8 end-to-end browser journeys</p>
          </div>
        </div>
      </section>

      <section id="results" aria-label="Results" className="wrap pt-8">
        <ul className="grid gap-4.5 min-[420px]:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <li key={s.text} className={`rounded-[28px] p-6 ${tints[s.tint]}`}>
              <p className="text-[56px] leading-none font-bold tracking-[-.05em]">{s.value}</p>
              <p className="mt-3 leading-snug font-medium">{s.text}</p>
            </li>
          ))}
        </ul>
        <ul aria-label="Technologies I use" className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 font-mono text-[15px] font-medium text-body">
          {technologies.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </section>

      <Section id="work" title="Selected work" intro="What each platform does, and the engineering behind it."><Projects /></Section>

      <Section id="how" title="How I build">
        <ol className="mt-12 grid gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
          {steps.map((step, i) => (
            <li key={step.text} className="relative max-sm:flex max-sm:items-center max-sm:gap-4">
              {i > 0 && <span aria-hidden="true" className="absolute border-dashed border-violet max-sm:bottom-[calc(50%+1.75rem)] max-sm:left-7 max-sm:h-8 max-sm:border-l-2 sm:top-7 sm:right-[calc(100%-1rem)] sm:hidden lg:right-full lg:block lg:w-[calc(100%-3.5rem)] lg:border-t-2" />}
              <span aria-hidden="true" className={`relative grid size-14 shrink-0 place-items-center rounded-full font-mono text-xl font-medium ${tints[step.tint]}`}>{i + 1}</span>
              <p className="text-[17px] leading-snug font-medium sm:mt-4 lg:pr-3">{step.text}</p>
            </li>
          ))}
        </ol>
        <h3 className="mt-20 text-[clamp(1.75rem,3vw,2.375rem)] leading-tight">Engineering choices behind the AI</h3>
        <ul className="mt-8 grid gap-4.5 sm:grid-cols-2">
          {choices.map((c) => (
            <li key={c.title} className={`flex flex-col rounded-[28px] p-6 sm:p-7.5 ${tints[c.tint]}`}>
              <h4 className="text-2xl font-semibold tracking-[-.02em]">{c.title}</h4>
              <p className="mt-2 mb-5 max-w-lg text-[17px] text-soft">{c.text}</p>
              <p className="mt-auto text-[14.5px] font-semibold">{c.project}</p>
            </li>
          ))}
        </ul>
      </Section>

      {assistantConfig() && (
        <Section id="ask" title="Ask about my work" intro="An assistant that answers only from this site, and shows where each answer came from.">
          <AskForm maxLength={MAX_QUESTION} />
          {evals && <p className="mt-4 text-[15px] text-body">Passed {evals.passed} of {evals.total} test questions on {evals.date}, including attempts to trick it.</p>}
        </Section>
      )}

      <Section id="skills" title="Skills, and where I used them">
        <dl className="mt-10 border-t border-line">
          {skills.map((s) => (
            <div key={s.group} className="grid gap-x-7 gap-y-1.5 border-b border-line py-5.5 lg:grid-cols-[240px_1.5fr_1fr]">
              <dt className="text-xl font-semibold tracking-[-.02em]">{s.group}</dt>
              <dd className="text-[17px]">{s.items}</dd>
              <dd className="text-[15.5px] font-medium text-violet"><span className="sr-only">Used in </span>{s.where}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="experience" title="Experience">
        <ol className="mt-11 grid gap-8.5">
          {experience.map((e) => (
            <li key={e.when} className="grid items-start gap-x-7 gap-y-3 lg:grid-cols-[240px_1fr]">
              <p className={`justify-self-start rounded-full px-4 py-1.5 text-[15px] font-medium ${tints[e.tint]}`}>{e.when}</p>
              <div>
                <h3 className="text-[22px] leading-tight">{e.role}</h3>
                <p className="mt-0.5 font-semibold text-violet">{e.place}</p>
                {e.text && <p className="mt-1.5 max-w-2xl text-[17px] text-body">{e.text}</p>}
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="articles" title="Articles" intro="I write about building AI and learning to code, on Medium and LinkedIn."><Articles /></Section>

      <Section id="about" title="About me">
        <div className="mt-11 grid gap-4.5 lg:grid-cols-[1fr_1.15fr]">
          <div className="flex flex-col justify-center gap-4.5 rounded-[28px] bg-lav p-6.5 text-lg sm:p-8.5">
            <p className="text-[27px] leading-tight font-semibold tracking-[-.02em]">{about.lead}</p>
            {about.body.map((p) => <p key={p} className="text-soft">{p}</p>)}
          </div>
          <div className="grid gap-4.5 sm:grid-cols-2">
            {([["Education", about.education, "bg-mint"], ["Certificates", about.certificates, "bg-sky"]] as const).map(([title, items, tint]) => (
              <div key={title} className={`rounded-[28px] p-6.5 ${tint}`}>
                <h3 className="text-[22px]">{title}</h3>
                <ul className="mt-4 grid gap-4">
                  {items.map((i) => <li key={i.title} className="text-[15.5px] text-soft"><strong className="block text-[17px] leading-snug font-semibold text-ink">{i.title}</strong>{i.detail}</li>)}
                </ul>
              </div>
            ))}
            {speaking && (
              <div className="relative min-h-60 overflow-hidden rounded-[28px] sm:col-span-2 sm:min-h-72">
                <Image src={speaking} alt={`${site.name} speaking into a microphone at a talk`} fill sizes="(min-width: 1024px) 632px, 100vw" className="object-cover object-[50%_35%]" />
              </div>
            )}
          </div>
        </div>
      </Section>
    </>
  );
}
