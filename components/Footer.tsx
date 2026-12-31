import { nav, site } from "@/content/site";
import { resumeHref } from "@/lib/assets";
import { Arrow } from "./ui";

const link = "inline-flex min-h-11 items-center gap-2.5 hover:text-mint lg:min-h-8";

export function Footer() {
  const resume = resumeHref();
  return (
    <footer id="contact" className="mt-16 px-3 pt-3 pb-6 sm:mt-24 sm:px-6 lg:px-10 lg:pb-14">
      <div className="mx-auto max-w-[1360px] rounded-[30px] bg-ink px-6 pt-9 pb-7 text-white shadow-[0_24px_60px_-24px_#25223899] sm:rounded-[44px] sm:px-10 sm:pt-12 lg:px-16 lg:pt-15 lg:pb-9">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[2.2fr_1fr_1.8fr_1.6fr] lg:gap-12">
          <div>
            <h2 className="mb-3 text-sm font-medium tracking-normal text-plum-text">Contact</h2>
            <a href={`mailto:${site.email}`} className={`${link} text-[17px] font-medium`}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true"><rect x="1.5" y="3" width="13" height="10" rx="2" /><path d="M2 4.500l6 4.500 6-4.500" /></svg>
              {site.email}
            </a>
          </div>
          <nav aria-labelledby="footer-explore">
            <h2 id="footer-explore" className="mb-3 text-sm font-medium tracking-normal text-plum-text">Explore</h2>
            <ul className="text-[15px] text-plum-text">
              {nav.map((item) => <li key={item.href}><a href={item.href} className={link}>{item.label}</a></li>)}
            </ul>
          </nav>
          <div>
            <h2 className="mb-3 text-sm font-medium tracking-normal text-plum-text">Follow me</h2>
            <ul className="flex flex-wrap gap-x-5 text-[15px]">
              <li><a href={site.instagram} className={link}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="1.5" y="1.5" width="13" height="13" rx="4" /><circle cx="8" cy="8" r="3" /><circle cx="11.7" cy="4.3" r=".5" fill="currentColor" /></svg>
                @soofiya.bs<span className="sr-only"> on Instagram</span>
              </a></li>
              <li><a href={site.linkedin} className={link}>
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><rect x="1" y="1" width="14" height="14" rx="3" fill="currentColor" /><g stroke="#252238" strokeWidth="1.7" fill="none"><path d="M4.700 6.800V12M7.500 12V6.800M7.500 9.200c0-3 3.900-3 3.900 0V12" /></g><circle cx="4.700" cy="4.500" r="1" fill="#252238" /></svg>
                LinkedIn
              </a></li>
              <li><a href={site.medium} className={link}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><circle cx="4.500" cy="8" r="4" /><ellipse cx="11" cy="8" rx="2" ry="3.800" /><ellipse cx="14.700" cy="8" rx=".8" ry="3.400" /></svg>
                Medium
              </a></li>
              {site.github && <li><a href={site.github} className={link}>GitHub</a></li>}
            </ul>
          </div>
          <div className="space-y-5">
            <a href={`mailto:${site.email}`} className="group block">
              <span className="flex items-center gap-2.5 text-[19px] font-semibold text-coral underline-offset-4 group-hover:underline">Email me <Arrow className="size-5.5 bg-coral text-ink" /></span>
              <span className="text-sm text-plum-text">Hiring an AI engineer in the UAE?</span>
            </a>
            {resume && (
              <a href={resume} download className="group block">
                <span className="flex items-center gap-2.5 text-[19px] font-semibold underline-offset-4 group-hover:underline">Download resume <Arrow className="size-5.5 bg-white text-ink" /></span>
                <span className="text-sm text-plum-text">PDF</span>
              </a>
            )}
          </div>
        </div>
        <p aria-hidden="true" className="mt-3 -ml-[.03em] text-[clamp(4.5rem,18.6vw,16.75rem)] leading-[1.28] font-bold tracking-[-.035em] whitespace-nowrap max-sm:text-[23vw]">soofiya</p>
        <p className="border-t border-plum-line pt-5 text-sm text-plum-text">{site.name} ©{new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
