"use client";

import { useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { Avatar } from "@/components/Avatar";
import { cn } from "@/lib/utils";

interface WidgetMessage {
  id: string;
  from: "visitor" | "agent";
  body: string;
}

/**
 * Customer-facing website widget (demo). In production this page is loaded in
 * an iframe by the embed script, identified by a signed visitor token, and
 * backed by the same conversations/messages model as the dashboard.
 */
export default function WidgetPage() {
  const [messages, setMessages] = useState<WidgetMessage[]>([
    { id: "w1", from: "agent", body: "Hi there! 👋 How can we help you today?" },
  ]);
  const [draft, setDraft] = useState("");
  const [started, setStarted] = useState(false);

  function send() {
    const body = draft.trim();
    if (!body) return;
    setMessages((list) => [
      ...list,
      { id: `w-${Date.now()}`, from: "visitor", body },
      {
        id: `w-${Date.now() + 1}`,
        from: "agent",
        body: "Thanks — an agent will reply here shortly. (Demo widget)",
      },
    ]);
    setDraft("");
    setStarted(true);
  }

  if (!started) {
    return (
      <main className="flex min-h-screen items-end justify-end bg-slate-100 p-4 dark:bg-slate-950">
        <button
          type="button"
          onClick={() => setStarted(true)}
          className="flex items-center gap-2 rounded-full bg-blue-600 px-4 py-3 text-sm font-medium text-white shadow-lg hover:bg-blue-700"
        >
          <MessageCircle className="h-5 w-5" /> Chat with us
        </button>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 p-4 dark:bg-slate-950">
      <div className="flex h-[560px] w-full max-w-sm flex-col overflow-hidden rounded-2xl bg-white shadow-xl dark:bg-slate-900">
        <header className="flex items-center gap-3 bg-blue-600 px-4 py-3 text-white">
          <Avatar name="PaperLayer Support" size="sm" />
          <div className="flex-1 leading-tight">
            <p className="text-sm font-semibold">PaperLayer Support</p>
            <p className="text-xs text-blue-100">Typically replies in minutes</p>
          </div>
          <X className="h-4 w-4 opacity-80" />
        </header>

        <div className="scroll-slim flex-1 space-y-2.5 overflow-y-auto bg-slate-50 p-4 dark:bg-slate-950/60">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn("flex", msg.from === "visitor" ? "justify-end" : "justify-start")}
            >
              <p
                className={cn(
                  "max-w-[80%] rounded-2xl px-3 py-2 text-sm leading-relaxed",
                  msg.from === "visitor"
                    ? "bg-blue-600 text-white"
                    : "bg-white text-slate-800 shadow-sm dark:bg-slate-800 dark:text-slate-100",
                )}
              >
                {msg.body}
              </p>
            </div>
          ))}
        </div>

        <form
          className="flex items-center gap-2 border-t border-slate-200 p-3 dark:border-slate-800"
          onSubmit={(e) => {
            e.preventDefault();
            send();
          }}
        >
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            className="flex-1 rounded-full border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-blue-400 dark:border-slate-700 dark:bg-slate-800"
            placeholder="Write a message…"
            aria-label="Message"
          />
          <button
            type="submit"
            disabled={!draft.trim()}
            className={cn(
              "rounded-full p-2.5 text-white",
              draft.trim() ? "bg-blue-600 hover:bg-blue-700" : "cursor-not-allowed bg-blue-300 dark:bg-blue-800",
            )}
            aria-label="Send message"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </main>
  );
}
