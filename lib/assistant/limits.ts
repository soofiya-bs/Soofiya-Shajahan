import type { CounterStore } from "./store";

export const MIN_QUESTION = 3;
export const MAX_QUESTION = 300;
export const PER_MINUTE = 5;
export const PER_DAY = 20;
export const MAX_OUTPUT_TOKENS = 1_200;

const DAY_SECONDS = 86_400;

/**
 * Claude Haiku 5.5, prompts up to 100,000 tokens: $0.10 in and $0.50 out per million tokens.
 * Money is counted in whole nano-dollars, so the counter never meets a fraction.
 * https://platform.claude.com/docs/en/models/haiku-5-5/overview
 */
const NANO_PER_INPUT_TOKEN = 100;
const NANO_PER_OUTPUT_TOKEN = 500;
const NANO_PER_DOLLAR = 1_000_000_000;

export function cleanQuestion(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const question = value.replace(/[\u0000-\u001f\u007f]+/g, " ").trim();
  return question.length >= MIN_QUESTION && question.length <= MAX_QUESTION ? question : null;
}

export async function allowVisitor(store: CounterStore, visitor: string, now: number): Promise<boolean> {
  const minute = await store.add(`ask:m:${visitor}:${Math.floor(now / 60_000)}`, 1, 120);
  if (minute > PER_MINUTE) return false;
  return (await store.add(`ask:d:${visitor}:${day(now)}`, 1, DAY_SECONDS)) <= PER_DAY;
}

export const cost = (inputTokens: number, outputTokens: number) =>
  inputTokens * NANO_PER_INPUT_TOKEN + outputTokens * NANO_PER_OUTPUT_TOKEN;

/** The most a request can cost, counting every prompt character as a whole token. */
export const worstCase = (promptCharacters: number) => cost(promptCharacters, MAX_OUTPUT_TOKENS);

export class DailyBudget {
  constructor(private readonly store: CounterStore, private readonly dollars: number) {}

  /** Takes the worst case before the call. Returns false when that would pass the cap. */
  async reserve(amount: number, now: number): Promise<boolean> {
    const total = await this.store.add(this.key(now), amount, 2 * DAY_SECONDS);
    if (total <= this.dollars * NANO_PER_DOLLAR) return true;
    await this.store.add(this.key(now), -amount, 2 * DAY_SECONDS);
    return false;
  }

  /** Gives back what the call didn't use. After a failed call the reserve is kept, which is the safe side. */
  async settle(reserved: number, actual: number, now: number): Promise<void> {
    await this.store.add(this.key(now), actual - reserved, 2 * DAY_SECONDS);
  }

  private key = (now: number) => `ask:spend:${day(now)}`;
}

const day = (now: number) => new Date(now).toISOString().slice(0, 10);
