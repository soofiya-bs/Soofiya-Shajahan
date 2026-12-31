import type { Metadata } from "next";
import { PrimaryLink } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="wrap flex min-h-[60svh] flex-col items-start justify-center gap-5 pt-32">
      <h1 className="text-[clamp(2.2rem,6vw,4rem)] leading-tight font-bold">This page doesn&apos;t exist</h1>
      <p className="text-lg text-body">The link may be old. My projects are all on the home page.</p>
      <PrimaryLink href="/#work">See my work</PrimaryLink>
    </div>
  );
}
