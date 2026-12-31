import { beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/ask/route";
import type * as Ask from "@/lib/assistant/ask";

const askClaude = vi.hoisted(() => vi.fn());
vi.mock("@/lib/assistant/ask", async (load) => ({ ...(await load<typeof Ask>()), askClaude }));

const answer = { answered: true, text: "Yes.", sources: [] };
const good = JSON.stringify({ question: "What did you build?" });

// The local store is shared by the whole file, so each test asks as a new visitor.
let visitor = 0;
const send = (body: string, { ip = `10.0.0.${visitor}`, origin = "http://site.test" } = {}) =>
  POST(new Request("http://site.test/api/ask", { method: "POST", body, headers: { origin, host: "site.test", "x-forwarded-for": ip } }));

beforeEach(() => {
  visitor++;
  vi.unstubAllEnvs();
  const env = { ASSISTANT_ENABLED: "true", ANTHROPIC_API_KEY: "test-key", UPSTASH_REDIS_REST_URL: "", UPSTASH_REDIS_REST_TOKEN: "", ASSISTANT_DAILY_USD: "0.50" };
  for (const [name, value] of Object.entries(env)) vi.stubEnv(name, value);
  askClaude.mockReset();
  askClaude.mockImplementation(async () => ({ answer, spent: 1 }));
});

describe("POST /api/ask", () => {
  it("answers a good question", async () => {
    const response = await send(good);
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual(answer);
  });

  it("is hidden when switched off", async () => {
    vi.stubEnv("ASSISTANT_ENABLED", "false");
    expect((await send(good)).status).toBe(404);
  });

  it("refuses other sites", async () => {
    expect((await send(good, { origin: "http://evil.test" })).status).toBe(403);
  });

  it.each(["", "not json", "null", "{}", JSON.stringify({ question: "x".repeat(301) }), JSON.stringify({ question: "ok?", pad: "x".repeat(3000) })])("refuses a bad body", async (body) => {
    expect((await send(body)).status).toBe(400);
  });

  it("limits each visitor", async () => {
    const statuses: number[] = [];
    for (let i = 0; i < 6; i++) statuses.push((await send(good)).status);
    expect(statuses).toEqual([200, 200, 200, 200, 200, 429]);
    expect((await send(good, { ip: "2.2.2.2" })).status).toBe(200);
  });

  it("never calls the API once the daily cap is reached", async () => {
    vi.stubEnv("ASSISTANT_DAILY_USD", "0.000001");
    expect((await send(good)).status).toBe(503);
    expect(askClaude).not.toHaveBeenCalled();
  });

  it("hides the reason when the API fails", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    askClaude.mockImplementation(async () => { throw new Error("secret detail"); });
    const response = await send(good);
    expect(response.status).toBe(502);
    expect(await response.text()).not.toContain("secret");
    expect(JSON.stringify(log.mock.calls)).not.toContain("secret");
    log.mockRestore();
  });
});
