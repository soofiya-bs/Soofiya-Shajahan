"use client";

import { useState, type ReactNode } from "react";

const filters = [["all", "All"], ["ai", "AI"], ["fullstack", "Full stack"], ["education", "Education"]] as const;

/** The cards are rendered on the server. This only switches which ones CSS shows. */
export function ProjectFilter({ children }: { children: ReactNode }) {
  const [filter, setFilter] = useState<(typeof filters)[number][0]>("all");
  return (
    <div data-filter={filter}>
      <div role="group" aria-label="Filter projects" className="mt-8 mb-10 flex flex-wrap gap-2.5">
        {filters.map(([value, label]) => (
          <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)} className="min-h-11 cursor-pointer rounded-full border border-line bg-white px-5.5 text-[15px] font-medium hover:bg-lav aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white">{label}</button>
        ))}
      </div>
      {children}
    </div>
  );
}
