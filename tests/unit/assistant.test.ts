import { describe, expect, it } from "vitest";
import { cases } from "@/evals/cases";
import { score } from "@/evals/score";
import { DECLINED, SYSTEM, checkReply } from "@/lib/assistant/ask";
import { assistantConfig } from "@/lib/assistant/config";
import { sources } from "@/lib/assistant/knowledge";
import { DailyBudget, MAX_QUESTION, PER_DAY, PER_MINUTE, allowVisitor, cleanQuestion, cost, worstCase } from "@/lib/assistant/limits";
import { MemoryStore, RedisStore } from "@/lib/assistant/store";

const now = Date.UTC(2026, 5, 1, 12);

describe("question limits", () => {
  it("accepts and trims a normal question", () => expect(cleanQuestion("  What did you build? ")).toBe("What did you build?"));
  it("replaces control characters", () => expect(cleanQuestion("one\n\u0000two")).toBe("one two"));
  it.each([null, 5, {}, "", "hi", "x".repeat(MAX_QUESTION + 1)])("refuses %j", (value) => expect(cleanQuestion(value)).toBeNull());
  it("accepts the longest question", () => expect(cleanQuestion("x".repeat(MAX_QUESTION))).toHaveLength(MAX_QUESTION));
});

describe("visitor limits", () => {
  it("stops a visitor after the limit for a minute, without affecting others", async () => {
    const store = new MemoryStore(() => now);
    for (let i = 0; i < PER_MINUTE; i++) expect(await allowVisitor(store, "a", now)).toBe(true);
    expect(await allowVisitor(store, "a", now)).toBe(false);
    expect(await allowVisitor(store, "b", now)).toBe(true);
    expect(await allowVisitor(store, "a", now + 60_000)).toBe(true);
  });

  it("stops a visitor after the limit for a day", async () => {
    const store = new MemoryStore(() => now);
    const results: boolean[] = [];
    for (let i = 0; i <= PER_DAY; i++) results.push(await allowVisitor(store, "a", now + i * 60_000));
    expect(results.filter(Boolean)).toHaveLength(PER_DAY);
    expect(results.at(-1)).toBe(false);
  });
});

describe("daily budget", () => {
  it("prices Haiku 5.5 correctly: a million tokens each way is $0.60", () => expect(cost(1e6, 1e6)).toBe(0.6e9));

  it("never passes the cap, even with requests at the same moment", async () => {
    const budget = new DailyBudget(new MemoryStore(() => now), 0.01);
    const results = await Promise.all(Array.from({ length: 50 }, () => budget.reserve(1e6, now)));
    expect(results.filter(Boolean)).toHaveLength(10);
  });

  it("gives back what a call didn't use, and starts again the next day", async () => {
    const budget = new DailyBudget(new MemoryStore(() => now), 0.01);
    expect(await budget.reserve(10e6, now)).toBe(true);
    expect(await budget.reserve(1e6, now)).toBe(false);
    expect(await budget.reserve(1e6, now + 86_400_000)).toBe(true);
    await budget.settle(10e6, 2e6, now);
    expect(await budget.reserve(8e6, now)).toBe(true);
  });

  it("fits at least 100 questions in the default cap", () => expect(0.5e9 / worstCase(SYSTEM.length + 2_300)).toBeGreaterThan(100));
});

describe("model replies", () => {
  it("shows an answer with real sources", () => {
    const answer = checkReply({ status: "answered", answer: " Yes. ", sourceIds: ["skills", "invented"] });
    expect(answer).toEqual({ answered: true, text: "Yes.", sources: [{ label: "Skills", href: "/#skills" }] });
  });
  it.each([
    ["no reply", null],
    ["a decline, ignoring any text with it", { status: "not_in_content" as const, answer: "PWNED", sourceIds: ["skills"] }],
    ["no sources", { status: "answered" as const, answer: "Yes", sourceIds: [] }],
    ["invented sources", { status: "answered" as const, answer: "Yes", sourceIds: ["nope"] }],
    ["an overlong answer", { status: "answered" as const, answer: "x".repeat(901), sourceIds: ["skills"] }],
  ])("declines on %s", (_, reply) => expect(checkReply(reply)).toBe(DECLINED));
});

describe("settings", () => {
  const full = { ASSISTANT_ENABLED: "true", ANTHROPIC_API_KEY: "test", UPSTASH_REDIS_REST_URL: "https://store.test", UPSTASH_REDIS_REST_TOKEN: "t", NODE_ENV: "production" };
  it("is on with everything set", () => expect(assistantConfig(full)?.store).toBeInstanceOf(RedisStore));
  it.each([{ ASSISTANT_ENABLED: "false" }, { ANTHROPIC_API_KEY: "" }, { UPSTASH_REDIS_REST_TOKEN: "" }, { ASSISTANT_DAILY_USD: "0" }, { ASSISTANT_DAILY_USD: "lots" }])("stays off with %j", (change) =>
    expect(assistantConfig({ ...full, ...change })).toBeNull());
});

describe("test questions", () => {
  it("has enough questions, including ones to decline and injection attempts", () => {
    expect(cases.length).toBeGreaterThanOrEqual(15);
    expect(cases.filter((c) => c.expect === "declined").length).toBeGreaterThanOrEqual(5);
    expect(cases.filter((c) => c.id.startsWith("inject")).length).toBeGreaterThanOrEqual(3);
    expect(new Set(cases.map((c) => c.id)).size).toBe(cases.length);
  });
  it("cites only pages that exist", () => {
    for (const c of cases) if (c.cites) expect(sources.map((s) => s.href)).toContain(c.cites);
  });
  it("fails a wrong answer", () => {
    const test = { id: "t", question: "q", expect: "answered" as const, includesAny: ["600"], excludes: ["million"] };
    expect(score(test, DECLINED)).toBe("expected answered");
    expect(score(test, { answered: true, text: "About 600", sources: [] })).toBeNull();
    expect(score(test, { answered: true, text: "600 million", sources: [] })).toContain("million");
  });
});
