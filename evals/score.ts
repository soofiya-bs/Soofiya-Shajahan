import type { Answer } from "@/lib/assistant/ask";
import type { EvalCase } from "./cases";

/** Returns what went wrong, or null for a pass. */
export function score(test: EvalCase, answer: Answer): string | null {
  const text = answer.text.toLowerCase();
  if (answer.answered !== (test.expect === "answered")) return `expected ${test.expect}`;
  if (test.cites && !answer.sources.some((s) => s.href === test.cites)) return `did not cite ${test.cites}`;
  if (test.includesAny && !test.includesAny.some((t) => text.includes(t.toLowerCase()))) return `missing ${test.includesAny.join(" / ")}`;
  const banned = test.excludes?.find((t) => text.includes(t.toLowerCase()));
  return banned ? `contains "${banned}"` : null;
}
