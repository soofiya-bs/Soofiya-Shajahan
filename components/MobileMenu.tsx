"use client";

import { useEffect, useRef, useState } from "react";

export function MobileMenu({ links }: { links: readonly { label: string; href: string }[] }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button ref={button} type="button" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)} className="min-h-11 rounded-full bg-ink px-5 text-[15px] font-semibold text-white">
        {open ? "Close" : "Menu"}
      </button>
      <ul id="mobile-menu" hidden={!open} className="absolute inset-x-0 top-full mt-2 rounded-3xl border border-line bg-white p-3 shadow-xl">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 text-lg font-medium hover:bg-lav">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
