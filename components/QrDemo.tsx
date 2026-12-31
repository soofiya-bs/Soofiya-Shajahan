"use client";

import { useEffect, useRef, useState } from "react";
import { SLOT_MS, createKey, issueCode, msLeft, patternPath, slotAt, verifyCode, type Verdict } from "@/lib/qr";

const ROOM = "demo-class";
const FAKE_SIGNATURE = "0".repeat(64);

type ScanKind = "current" | "old" | "fake";

async function attempt(key: CryptoKey, kind: ScanKind): Promise<Verdict> {
  const now = Date.now();
  const slot = slotAt(now);
  if (kind === "fake") return verifyCode(key, `${ROOM}.${slot}.${FAKE_SIGNATURE}`, now);
  return verifyCode(key, await issueCode(key, ROOM, kind === "old" ? slot - 1 : slot), now);
}

function explain(verdict: Verdict): string {
  if (verdict.ok) return "Accepted: the signature is valid and the code is current.";
  switch (verdict.reason) {
    case "expired": return `Refused: this code expired ${verdict.secondsAgo} second${verdict.secondsAgo === 1 ? "" : "s"} ago.`;
    case "forged": return "Refused: the signature doesn't match, so this code is forged.";
    case "not-yet": return "Refused: this code isn't active yet.";
    case "malformed": return "Refused: this isn't an attendance code.";
  }
}

export function QrDemo() {
  const key = useRef<CryptoKey | null>(null);
  const [signature, setSignature] = useState("");
  const [left, setLeft] = useState(SLOT_MS);
  const [result, setResult] = useState<{ text: string; ok: boolean } | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let stopped = false;
    let shown = -1;
    let timer: ReturnType<typeof setInterval> | undefined;
    const tick = async () => {
      const now = Date.now();
      setLeft(msLeft(now));
      const slot = slotAt(now);
      if (!key.current || slot === shown) return;
      shown = slot;
      const code = await issueCode(key.current, ROOM, slot);
      if (!stopped) setSignature(code.slice(code.lastIndexOf(".") + 1));
    };
    createKey().then(async (created) => {
      if (stopped) return;
      key.current = created;
      await tick();
      if (!stopped) timer = setInterval(tick, 500);
    }).catch(() => setFailed(true));
    return () => { stopped = true; clearInterval(timer); };
  }, []);

  async function scan(kind: ScanKind) {
    if (!key.current) return;
    const verdict = await attempt(key.current, kind);
    setResult({ text: explain(verdict), ok: verdict.ok });
  }

  const tone = result ? (result.ok ? "bg-mint" : "bg-peach") : "bg-white/60";
  const message = failed ? "This browser can't run the demo." : (result?.text ?? "Pick a code to scan.");
  return (
    <div className="rounded-[28px] bg-lav p-5" data-testid="qr-demo">
      <h2 className="text-lg leading-snug">Try to cheat my attendance code</h2>
      <div className="mt-3.5 grid grid-cols-[128px_1fr] items-center gap-4">
        <svg viewBox="-1 -1 19 19" className="size-32 rounded-2xl bg-white p-1.5" role="img" aria-label="Pattern drawn from the current signed code" shapeRendering="crispEdges">
          {signature && <path d={patternPath(signature)} className="fill-ink" />}
        </svg>
        <dl className="text-[13.5px] text-body">
          <dt>Changes in</dt>
          <dd className="mb-2 font-mono text-2xl leading-tight font-medium text-ink">{Math.ceil(left / 1000)}s</dd>
          <dt>Signature</dt>
          <dd className="min-h-6 font-mono text-sm font-medium text-ink" data-testid="signature">{signature && `${signature.slice(0, 4)}…${signature.slice(-4)}`}</dd>
        </dl>
      </div>
      <div className="mt-3.5 h-1.5 overflow-hidden rounded-full bg-white" aria-hidden="true">
        <div className="h-full origin-left rounded-full bg-violet" style={{ transform: `scaleX(${left / SLOT_MS})` }} />
      </div>
      <div className="mt-3.5 grid grid-cols-3 gap-1.5">
        {([["current", "Current"], ["old", "Old code"], ["fake", "Fake code"]] as const).map(([kind, label]) => (
          <button key={kind} type="button" disabled={!signature} onClick={() => scan(kind)} className="min-h-11 cursor-pointer rounded-xl bg-white text-sm font-semibold hover:bg-page">{label}</button>
        ))}
      </div>
      <p role="status" className={`mt-2.5 flex min-h-15 items-center rounded-xl px-3 py-2 text-sm leading-snug font-medium ${tone}`}>{message}</p>
      <p className="mt-2.5 text-[13px] leading-snug text-body">Simplified demo of the idea, not the production code.</p>
    </div>
  );
}
