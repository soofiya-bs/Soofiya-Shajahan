import { writeFileSync } from "node:fs";
import Anthropic from "@anthropic-ai/sdk";
import { MODEL, askClaude } from "@/lib/assistant/ask";
import { cases, type EvalCase } from "./cases";
import { score } from "./score";

if (!process.env.ANTHROPIC_API_KEY) {
  console.error("Set ANTHROPIC_API_KEY in .env.local first. Nothing was run, and no results were written.");
  process.exit(1);
}

const client = new Anthropic();
const failures: string[] = [];

async function run(test: EvalCase) {
  let problem: string | null;
  try {
    problem = score(test, (await askClaude(client, test.question)).answer);
  } catch (error) {
    problem = error instanceof Error ? error.message : "request failed";
  }
  if (problem) failures.push(test.id);
  console.log(`${problem ? "FAIL" : "pass"}  ${test.id}${problem ? `: ${problem}` : ""}`);
}

for (let i = 0; i < cases.length; i += 5) await Promise.all(cases.slice(i, i + 5).map(run));

const results = { model: MODEL, date: new Date().toISOString().slice(0, 10), passed: cases.length - failures.length, total: cases.length, failures };
writeFileSync("evals/results.json", `${JSON.stringify(results, null, 2)}\n`);
console.log(`\n${results.passed} of ${results.total} passed. Saved to evals/results.json.`);
process.exit(failures.length ? 1 : 0);
