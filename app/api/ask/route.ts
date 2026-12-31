import { createHash } from "node:crypto";
import Anthropic from "@anthropic-ai/sdk";
import { SYSTEM, askClaude } from "@/lib/assistant/ask";
import { assistantConfig } from "@/lib/assistant/config";
import { DailyBudget, allowVisitor, cleanQuestion, worstCase } from "@/lib/assistant/limits";

const MAX_BODY = 2_000;
const reply = (status: number, body: object) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  const config = assistantConfig();
  if (!config) return reply(404, { error: "The assistant is switched off." });
  if (!sameOrigin(request)) return reply(403, { error: "This request came from another site." });

  const question = cleanQuestion(await readQuestion(request));
  if (!question) return reply(400, { error: "Please ask a question of 3 to 300 characters." });

  try {
    const now = Date.now();
    if (!(await allowVisitor(config.store, visitorId(request, now), now))) {
      return reply(429, { error: "That's the limit for now. Please try again later." });
    }
    const budget = new DailyBudget(config.store, config.dailyUsd);
    const reserved = worstCase(SYSTEM.length + question.length + 2_000);
    if (!(await budget.reserve(reserved, now))) {
      return reply(503, { error: "The assistant has reached its limit for today." });
    }
    const { answer, spent } = await askClaude(new Anthropic({ apiKey: config.apiKey }), question);
    await budget.settle(reserved, spent, now);
    return reply(200, answer);
  } catch (error) {
    // The name only: the message could contain the visitor's text.
    console.error("Assistant failed:", error instanceof Error ? error.name : "unknown");
    return reply(502, { error: "The assistant isn't available right now." });
  }
}

function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  try {
    return origin !== null && new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

async function readQuestion(request: Request): Promise<unknown> {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const chunks: Uint8Array[] = [];
  for (let size = 0; ; ) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > MAX_BODY) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  try {
    const body: unknown = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    return typeof body === "object" && body !== null && "question" in body ? body.question : null;
  } catch {
    return null;
  }
}

/** Vercel sets x-forwarded-for itself, so visitors can't choose it. Only a daily hash is stored. */
function visitorId(request: Request, now: number): string {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  return createHash("sha256").update(`${new Date(now).toISOString().slice(0, 10)}:${ip}`).digest("hex").slice(0, 24);
}
