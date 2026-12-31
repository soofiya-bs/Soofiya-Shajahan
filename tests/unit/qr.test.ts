import { beforeAll, describe, expect, it } from "vitest";
import { SLOT_MS, createKey, issueCode, msLeft, patternPath, slotAt, verifyCode } from "@/lib/qr";

const slot = 1000;
const now = slot * SLOT_MS + 4_000;
let key: CryptoKey;
beforeAll(async () => { key = await createKey(); });

describe("rotating code", () => {
  it("accepts the current code", async () => {
    expect(await verifyCode(key, await issueCode(key, "room", slot), now)).toEqual({ ok: true });
  });

  it("accepts a code until its last millisecond, then refuses it", async () => {
    const code = await issueCode(key, "room", slot);
    const end = (slot + 1) * SLOT_MS;
    expect(await verifyCode(key, code, end - 1)).toEqual({ ok: true });
    expect(await verifyCode(key, code, end)).toEqual({ ok: false, reason: "expired", secondsAgo: 1 });
  });

  it("says how long ago an old code expired", async () => {
    expect(await verifyCode(key, await issueCode(key, "room", slot - 1), now)).toEqual({ ok: false, reason: "expired", secondsAgo: 5 });
  });

  it("refuses a code from the future", async () => {
    expect(await verifyCode(key, await issueCode(key, "room", slot + 1), now)).toEqual({ ok: false, reason: "not-yet" });
  });

  it("refuses a code signed with another key", async () => {
    expect(await verifyCode(key, await issueCode(await createKey(), "room", slot), now)).toEqual({ ok: false, reason: "forged" });
  });

  it("refuses an old code whose time was edited to look current", async () => {
    const old = await issueCode(key, "room", slot - 1);
    expect(await verifyCode(key, old.replace(`.${slot - 1}.`, `.${slot}.`), now)).toEqual({ ok: false, reason: "forged" });
  });

  it("refuses a code moved to another class", async () => {
    const code = await issueCode(key, "room", slot);
    expect(await verifyCode(key, code.replace("room", "lab"), now)).toEqual({ ok: false, reason: "forged" });
  });

  it.each(["", "room", "room.1000", "room.1000.xyz", `room.-1.${"0".repeat(64)}`, `ROOM!.1.${"0".repeat(64)}`])("refuses malformed text %j", async (code) => {
    expect(await verifyCode(key, code, now)).toEqual({ ok: false, reason: "malformed" });
  });
});

describe("timing and pattern", () => {
  it("counts down to the next slot", () => {
    expect(slotAt(now)).toBe(slot);
    expect(msLeft(now)).toBe(11_000);
    expect(msLeft(slot * SLOT_MS)).toBe(SLOT_MS);
  });

  it("draws the same pattern for the same signature only", () => {
    expect(patternPath("ab12".repeat(16))).toBe(patternPath("ab12".repeat(16)));
    expect(patternPath("ab12".repeat(16))).not.toBe(patternPath("cd34".repeat(16)));
  });
});
