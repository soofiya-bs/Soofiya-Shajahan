import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { z } from "zod";

const inPublic = (file: string) => (existsSync(join(process.cwd(), "public", file)) ? `/${file}` : null);

/** Read at build time. A missing file hides its button or picture, so nothing links to a dead page. */
export const resumeHref = () => inPublic("soofiya-shajahan-resume.pdf");
export const portraitSrc = () => inPublic("portrait.jpg");
export const speakingSrc = () => inPublic("speaking.jpg");

const Results = z.object({ passed: z.number().int(), total: z.number().int().positive(), date: z.string() });

/** Written only by a real run of `npm run eval`. */
export function evalResults(): z.infer<typeof Results> | null {
  const file = join(process.cwd(), "evals", "results.json");
  return existsSync(file) ? Results.parse(JSON.parse(readFileSync(file, "utf8"))) : null;
}
