"use client";

import { useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { Avatar } from "@/components/Avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
    { id: "w1", from: "agent", body: "Hi there! How can we help you today?" },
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
      <main className="flex min-h-screen items-end justify-end bg-background p-4">
        <Button
          type="button"
          onClick={() => setStarted(true)}
          className="h-10 rounded-full px-4 shadow-lg shadow-black/10"
        >
          <MessageCircle className="h-5 w-5" /> Chat with us
        </Button>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="flex h-[560px] w-full max-w-sm flex-col overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-2xl shadow-black/10">
        <header className="flex items-center gap-3 bg-primary px-4 py-3 text-primary-foreground">
          <Avatar name="PaperLayer Support" size="sm" />
          <div className="flex-1 leading-tight">
            <p className="text-sm font-semibold tracking-tight">PaperLayer Support</p>
            <p className="text-xs text-primary-foreground/70">
              Typically replies in minutes
            </p>
          </div>
          <X className="h-4 w-4 opacity-70" />
        </header>

        <div className="scroll-slim flex-1 space-y-2.5 overflow-y-auto bg-background p-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn("flex", msg.from === "visitor" ? "justify-end" : "justify-start")}
            >
              <p
                className={cn(
                  "max-w-[80%] rounded-lg px-3 py-2 text-sm leading-relaxed shadow-[0_1px_2px_rgba(0,0,0,0.04)]",
                  msg.from === "visitor"
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-foreground",
                )}
              >
                {msg.body}
              </p>
            </div>
          ))}
        </div>

        <form
          className="flex items-center gap-2 border-t border-border p-3"
          onSubmit={(e) => {
            e.preventDefault();
            send();
          }}
        >
          <Input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            className="h-10 rounded-full px-4"
            placeholder="Write a message…"
            aria-label="Message"
          />
          <Button
            type="submit"
            size="icon"
            disabled={!draft.trim()}
            className="h-10 w-10 shrink-0 rounded-full"
            aria-label="Send message"
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </main>
  );
}
