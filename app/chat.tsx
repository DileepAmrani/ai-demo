"use client";

import { useChat } from "@ai-sdk/react";
import { useState } from "react";

export function Chat() {
  const [input, setInput] = useState("");
  const { messages, sendMessage, status, error, regenerate } = useChat();
  const busy = status === "submitted" || status === "streaming";

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col gap-4 p-6">
      <h1 className="text-2xl font-bold">Ask about my services</h1>

      <div className="flex flex-1 flex-col gap-3">
        {messages.map((m) => (
          <div key={m.id} className="whitespace-pre-wrap">
            <strong>{m.role === "user" ? "You: " : "AI: "}</strong>
            {m.parts.map((p, i) =>
              p.type === "text" ? <span key={i}>{p.text}</span> : null
            )}
          </div>
        ))}
        {error && <p className="text-red-600">Something went wrong. Check the terminal.</p>}
      </div>

      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (!input.trim() || busy) return;
          sendMessage({ text: input });
          setInput("");
        }}
      >
        <input
          className="flex-1 rounded border p-3"
          aria-label="Your question"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="What can you build for me?"
        />
        <button className="rounded bg-blue-600 px-5 text-white disabled:opacity-50" disabled={busy}>
          Send
        </button>
        {status === "submitted" && <p className="opacity-60">Thinking...</p>}
        {error && (
          <div className="flex items-center gap-3 text-red-500">
            <p>{error.message}</p>
            <button className="rounded border px-3 py-1" onClick={() => regenerate()}>
              Try again
            </button>
          </div>
        )}
      </form>
    </main>
  );
}
