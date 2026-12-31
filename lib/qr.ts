/**
 * The idea behind a rotating, signed QR code. Simplified: the real platform signs on the
 * server and checks the student's phone as well.
 *
 * A code is "<class>.<slot>.<signature>", where a slot is a 15-second window and the
 * signature is an HMAC-SHA256 of the first two parts.
 */
export const SLOT_MS = 15_000;
const SHAPE = /^([a-z0-9-]{1,40})\.(\d{1,12})\.([0-9a-f]{64})$/;

export type Verdict =
  | { ok: true }
  | { ok: false; reason: "malformed" | "forged" | "not-yet" }
  | { ok: false; reason: "expired"; secondsAgo: number };

export const slotAt = (now: number) => Math.floor(now / SLOT_MS);
export const msLeft = (now: number) => SLOT_MS - (now % SLOT_MS);

export function createKey(): Promise<CryptoKey> {
  return crypto.subtle.generateKey({ name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]) as Promise<CryptoKey>;
}

export async function issueCode(key: CryptoKey, room: string, slot: number): Promise<string> {
  const body = `${room}.${slot}`;
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(body));
  return `${body}.${toHex(new Uint8Array(signature))}`;
}

export async function verifyCode(key: CryptoKey, code: string, now: number): Promise<Verdict> {
  const match = SHAPE.exec(code);
  if (!match) return { ok: false, reason: "malformed" };
  const [, room = "", slotText = "", signature = ""] = match;

  // Check the signature first: nothing else in the code can be trusted until it passes.
  const genuine = await crypto.subtle.verify("HMAC", key, fromHex(signature), new TextEncoder().encode(`${room}.${slotText}`));
  if (!genuine) return { ok: false, reason: "forged" };

  const slot = Number(slotText);
  if (slot > slotAt(now)) return { ok: false, reason: "not-yet" };
  if (slot < slotAt(now)) {
    return { ok: false, reason: "expired", secondsAgo: Math.floor((now - (slot + 1) * SLOT_MS) / 1000) + 1 };
  }
  return { ok: true };
}

/** An SVG path that looks like a QR code. It is drawn from the signature and is not scannable. */
export function patternPath(signature: string, size = 17): string {
  const bits = [...signature].flatMap((c) => [8, 4, 2, 1].map((bit) => (parseInt(c, 16) & bit) !== 0));
  const corners = [[0, 0], [size - 5, 0], [0, size - 5]] as const;
  let next = 0;
  let path = "";
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const corner = corners.find(([cx, cy]) => x >= cx - 1 && x <= cx + 5 && y >= cy - 1 && y <= cy + 5);
      const filled = corner ? inFinder(x - corner[0], y - corner[1]) : bits[next++ % bits.length];
      if (filled) path += `M${x} ${y}h1v1h-1z`;
    }
  }
  return path;
}

const inFinder = (x: number, y: number) =>
  x >= 0 && x < 5 && y >= 0 && y < 5 && (x % 4 === 0 || y % 4 === 0 || (x === 2 && y === 2));
const toHex = (bytes: Uint8Array) => Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
const fromHex = (hex: string) => Uint8Array.from(hex.match(/../g) ?? [], (pair) => parseInt(pair, 16));
