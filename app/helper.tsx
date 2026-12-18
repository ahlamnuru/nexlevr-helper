"use client";

import { useState } from "react";

type Message = { role: "you" | "helper"; text: string };

const SUGGESTIONS = [
  "How do I submit a quest?",
  "Do I need to know Next.js?",
  "What do I get at the end?",
];

export default function Helper() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  async function ask(q: string) {
    const text = q.trim();
    if (!text || loading) return;
    setMessages((m) => [...m, { role: "you", text }]);
    setQuestion("");
    setLoading(true);
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: text }),
      });
      const data = await res.json();
      setMessages((m) => [
        ...m,
        { role: "helper", text: data.answer ?? data.error ?? "No answer." },
      ]);
    } catch {
      setMessages((m) => [
        ...m,
        { role: "helper", text: "Something went wrong. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      {messages.length === 0 && (
        <div className="mb-6 flex flex-wrap gap-2">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => ask(s)}
              className="rounded-full border border-neutral-800 px-4 py-2 text-sm text-neutral-300 hover:border-red-600"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <div className="mb-6 flex flex-col gap-3">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm ${
              m.role === "you"
                ? "self-end bg-red-600 text-white"
                : "self-start border border-neutral-800 bg-neutral-900 text-neutral-200"
            }`}
          >
            {m.text}
          </div>
        ))}
        {loading && <p className="text-sm text-neutral-500">Thinking…</p>}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(question);
        }}
        className="flex gap-2"
      >
        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          maxLength={300}
          placeholder="Ask about the internship…"
          className="flex-1 rounded-xl border border-neutral-800 bg-neutral-900 px-4 py-3 text-white placeholder-neutral-600 outline-none focus:border-red-600"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-red-600 px-5 py-3 font-bold hover:bg-red-500 disabled:opacity-50"
        >
          Ask
        </button>
      </form>
    </div>
  );
}
