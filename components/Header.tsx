import Link from "next/link";
import { nav, site } from "@/content/site";
import { resumeHref } from "@/lib/assets";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const resume = resumeHref();
  const action = resume ? { label: "Download resume", href: resume } : { label: "Email me", href: `mailto:${site.email}` };
  return (
    <header className="fixed inset-x-0 top-3.5 z-10 px-4">
      <nav aria-label="Main" className="relative mx-auto flex min-h-15 max-w-[1100px] items-center justify-between gap-6 rounded-[30px] border border-line bg-white py-1.5 pr-1.5 pl-6 shadow-[0_12px_32px_-20px_#25223866]">
        <Link prefetch={false} href="/" className="py-2 text-[17px] font-semibold whitespace-nowrap">{site.name}</Link>
        <ul className="ml-auto hidden gap-6 text-[15px] text-body lg:flex">
          {nav.map((item) => (
            <li key={item.href}><a href={item.href} className="py-3 hover:text-ink">{item.label}</a></li>
          ))}
        </ul>
        <a href={action.href} download={resume ? true : undefined} className="hidden min-h-11 items-center rounded-full bg-ink px-5.5 text-[15px] font-semibold text-white hover:bg-violet-deep lg:inline-flex">{action.label}</a>
        <MobileMenu links={resume ? [...nav, action] : nav} />
      </nav>
    </header>
  );
}
