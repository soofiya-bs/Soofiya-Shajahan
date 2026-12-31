import { articleDate, articles } from "@/content/articles";

export function Articles() {
  return (
    <ul className="mt-10 border-t border-line">
      {articles.map((a) => (
        <li key={a.title} className="grid gap-x-7 gap-y-2 border-b border-line py-6 lg:grid-cols-[240px_1fr] lg:items-baseline">
          <time dateTime={a.date} className="text-[15.5px] font-medium text-body">{articleDate(a.date)}</time>
          <div>
            <h3 className="text-[22px] leading-tight">
              <a href={a.href} className="underline decoration-[#bdb4d6] decoration-2 underline-offset-4 hover:text-violet hover:decoration-violet">{a.title}</a>
            </h3>
            <p className="mt-1.5 max-w-2xl text-[17px] text-body">{a.summary}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
