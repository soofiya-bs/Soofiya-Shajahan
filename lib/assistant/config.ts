import { MemoryStore, RedisStore, type CounterStore } from "./store";

export interface AssistantConfig {
  apiKey: string;
  store: CounterStore;
  dailyUsd: number;
}

let localStore: MemoryStore | undefined;

/** Returns null unless everything the assistant needs is present, so a half-finished setup stays off. */
export function assistantConfig(env: Record<string, string | undefined> = process.env): AssistantConfig | null {
  const apiKey = env.ANTHROPIC_API_KEY;
  const dailyUsd = Number(env.ASSISTANT_DAILY_USD ?? "0.50");
  if (env.ASSISTANT_ENABLED !== "true" || !apiKey || !(dailyUsd > 0)) return null;

  const { UPSTASH_REDIS_REST_URL: url, UPSTASH_REDIS_REST_TOKEN: token } = env;
  if (url && token) return { apiKey, dailyUsd, store: new RedisStore(url, token) };
  if (env.NODE_ENV === "production") return null;
  return { apiKey, dailyUsd, store: (localStore ??= new MemoryStore()) };
}
