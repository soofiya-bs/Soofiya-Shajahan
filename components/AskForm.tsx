"use client";

import { useState, type FormEvent } from "react";

interface Answer { answered: boolean; text: string; sources: { label: string; href: string }[] }

export function AskForm({ maxLength }: { maxLength: number }) {
  const [busy, setBusy] = useState(false);
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const question = new FormData(event.currentTarget).get("question");
    setBusy(true);
    setError("");
    setAnswer(null);
    try {
      const response = await fetch("/api/ask", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question }) });
      const body = (await response.json()) as Answer & { error?: string };
      if (response.ok) setAnswer(body);
      else setError(body.error ?? "The assistant isn't available right now.");
    } catch {
      setError("The assistant can't be reached. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mt-10 rounded-[28px] bg-lav p-6 sm:p-8">
      <form onSubmit={submit}>
        <label htmlFor="question" className="font-semibold">Your question</label>
        <div className="mt-2 flex gap-2.5 max-sm:flex-col">
          <input id="question" name="question" required minLength={3} maxLength={maxLength} autoComplete="off" aria-describedby="question-note" className="min-h-14 w-full rounded-2xl border border-[#8d84ab] bg-white px-4.5 text-lg" />
          <button type="submit" disabled={busy} className="min-h-14 cursor-pointer rounded-full bg-ink px-8 font-semibold text-white hover:bg-violet-deep">{busy ? "Asking" : "Ask"}</button>
        </div>
        <p id="question-note" className="mt-2.5 text-[15px] text-soft">For example: how do you stop students sharing a QR code? Your question is sent to the Claude API, so leave out private details.</p>
      </form>
      <div role="status">
        {busy && <p className="mt-5">Looking through the site…</p>}
        {error && <p className="mt-5 rounded-2xl bg-peach p-5">{error}</p>}
        {answer && (
          <div className="mt-5 rounded-2xl bg-white p-5 text-lg">
            <p>{answer.text}</p>
            {answer.sources.length > 0 && (
              <p className="mt-3 text-[15px] text-body">From: {answer.sources.map((s, i) => <span key={s.href + s.label}>{i > 0 && ", "}<a href={s.href} className="font-medium text-violet underline underline-offset-4">{s.label}</a></span>)}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
