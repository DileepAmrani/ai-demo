import { Suspense } from "react";
import { Chat } from "./chat";

function ChatFallback() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col gap-4 p-6">
      <h1 className="text-2xl font-bold">Ask about my services</h1>
      <div className="flex-1" />
      <form className="flex gap-2">
        <input
          className="flex-1 rounded border p-3"
          aria-label="Your question"
          placeholder="What can you build for me?"
          disabled
        />
        <button className="rounded bg-blue-600 px-5 text-white opacity-50" disabled>
          Send
        </button>
      </form>
    </main>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<ChatFallback />}>
      <Chat />
    </Suspense>
  );
}
