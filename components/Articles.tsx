import { articleDate, articles } from "@/content/articles";

export function Articles() {
  return (
    <ul className="mt-10 border-t border-line">
      {articles.map((a) => (
        <li key={a.title} className="grid gap-x-7 gap-y-2 border-b border-line py-6 lg:grid-cols-[240px_1fr_auto] lg:items-baseline">
          <time dateTime={a.date} className="text-[15.5px] font-medium text-body">{articleDate(a.date)}</time>
          <div>
            <h3 className="text-[22px] leading-tight">
              <a href={a.links[0]?.href} className="underline-offset-4 hover:text-violet hover:underline">{a.title}</a>
            </h3>
            <p className="mt-1.5 max-w-2xl text-[17px] text-body">{a.summary}</p>
          </div>
          <ul className="flex gap-2">
            {a.links.map((link) => (
              <li key={link.site}>
                <a href={link.href} className={`inline-flex min-h-11 items-center rounded-full px-4.5 text-[15px] font-semibold hover:bg-lav ${link.site === "Medium" ? "bg-mint" : "bg-sky"}`}>
                  <span className="sr-only">Read “{a.title}” on </span>{link.site}
                </a>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
