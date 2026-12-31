/** A counter that adds and returns the new total in one step, so parallel requests can't slip past a limit. */
export interface CounterStore {
  add(key: string, amount: number, ttlSeconds: number): Promise<number>;
}

export class RedisStore implements CounterStore {
  constructor(private readonly url: string, private readonly token: string) {}

  async add(key: string, amount: number, ttlSeconds: number): Promise<number> {
    const response = await fetch(`${this.url.replace(/\/$/, "")}/multi-exec`, {
      method: "POST",
      headers: { Authorization: `Bearer ${this.token}`, "Content-Type": "application/json" },
      body: JSON.stringify([["INCRBY", key, amount], ["EXPIRE", key, ttlSeconds]]),
      signal: AbortSignal.timeout(4_000),
      cache: "no-store",
    });
    if (!response.ok) throw new Error(`Counter store answered ${response.status}`);
    const total = ((await response.json()) as { result?: unknown }[])[0]?.result;
    if (typeof total !== "number") throw new Error("Counter store sent an unexpected answer");
    return total;
  }
}

/** For tests, evals and local development only: each server process has its own copy. */
export class MemoryStore implements CounterStore {
  private readonly totals = new Map<string, { total: number; expires: number }>();
  constructor(private readonly now: () => number = Date.now) {}

  async add(key: string, amount: number, ttlSeconds: number): Promise<number> {
    const old = this.totals.get(key);
    const total = (old && old.expires > this.now() ? old.total : 0) + amount;
    this.totals.set(key, { total, expires: this.now() + ttlSeconds * 1000 });
    return total;
  }
}
