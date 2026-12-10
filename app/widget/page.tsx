"use client";

import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Send,
  X,
} from "lucide-react";
import { Avatar } from "@/components/Avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface WidgetMessage {
  id: string;
  from: "visitor" | "agent";
  body: string;
}

const ARTICLES: { title: string; body: string }[] = [
  {
    title: "How to use agent bots?",
    body: "Agent bots can auto-reply to common questions on this channel. An admin enables them under Settings → Inboxes.",
  },
  {
    title: "How to use webhooks?",
    body: "Webhooks send signed events to your server whenever a conversation is created or a message arrives. Find them under Settings → Integrations.",
  },
  {
    title: "How to invite agents and manage your support team?",
    body: "Invite teammates from Settings → Agents or Teams — they can be scoped to specific inboxes.",
  },
];

/**
 * Customer-facing website widget (demo). In production this page is loaded in
 * an iframe by the embed script, identified by a signed visitor token, and
 * backed by the same conversations/messages model as the dashboard.
 * Anchored bottom-right like Chatwoot: circular launcher, panel above it.
 */
export default function WidgetPage() {
  const [messages, setMessages] = useState<WidgetMessage[]>([
    { id: "w1", from: "agent", body: "Hi there! How can we help you today?" },
  ]);
  const [draft, setDraft] = useState("");
  const [open, setOpen] = useState(false);
  const [inThread, setInThread] = useState(false);

  // Deep-link states for embeds/demos: ?open=1 opens the panel, ?thread=1 opens the thread.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.has("open") || params.has("thread")) setOpen(true);
    if (params.has("thread")) setInThread(true);
  }, []);

  function send() {
    const body = draft.trim();
    if (!body) return;
    setMessages((list) => [
      ...list,
      { id: `w-${Date.now()}`, from: "visitor", body },
      {
        id: `w-${Date.now() + 1}`,
        from: "agent",
        body: "Thanks — an agent will reply here shortly.",
      },
    ]);
    setDraft("");
  }

  function openArticle(index: number) {
    const article = ARTICLES[index];
    setMessages((list) => [
      ...list,
      { id: `w-article-${index}`, from: "agent", body: `${article.title}\n\n${article.body}` },
    ]);
    setInThread(true);
  }

  return (
    <main className="relative min-h-screen bg-background">
      <div className="absolute inset-x-3 bottom-3 flex flex-col items-end gap-3 sm:inset-x-auto sm:bottom-4 sm:right-4 sm:w-[384px]">
        {open && (
          <section className="flex h-[min(640px,calc(100vh-120px))] w-full flex-col overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-2xl shadow-black/10">
            <header className="flex items-center gap-3 bg-primary px-4 py-3.5 text-primary-foreground">
              {inThread && (
                <button
                  type="button"
                  onClick={() => setInThread(false)}
                  className="-ml-1 rounded-full p-1 transition-colors hover:bg-white/15"
                  aria-label="Back to home"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              )}
              <Avatar name="PaperLayer Support" size="sm" />
              <div className="flex-1 leading-tight">
                <p className="text-sm font-semibold tracking-tight">PaperLayer Support</p>
                <p className="text-xs text-primary-foreground/70">
                  Typically replies in minutes
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="-mr-1 rounded-full p-1 transition-colors hover:bg-white/15"
                aria-label="Close chat"
              >
                <X className="h-4 w-4" />
              </button>
            </header>

            {inThread ? (
              <>
                <div className="scroll-slim flex-1 space-y-2.5 overflow-y-auto bg-background p-4">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={cn(
                        "flex",
                        msg.from === "visitor" ? "justify-end" : "justify-start",
                      )}
                    >
                      <p
                        className={cn(
                          "max-w-[80%] whitespace-pre-wrap rounded-lg px-3 py-2 text-sm leading-relaxed shadow-[0_1px_2px_rgba(0,0,0,0.04)]",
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
                    autoFocus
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
              </>
            ) : (
              <div className="scroll-slim flex-1 overflow-y-auto p-4">
                <h2 className="text-lg font-semibold tracking-tight">Hi there!</h2>
                <p className="mt-1 text-sm leading-relaxed text-body">
                  We make it simple to connect with us. Feel free to ask us anything or
                  share your feedback.
                </p>

                <div className="mt-4 rounded-lg border border-border bg-background p-4">
                  <div className="flex items-start gap-3">
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold tracking-tight">We are online</p>
                      <p className="mt-0.5 text-sm text-mute">
                        Typically replies in minutes
                      </p>
                    </div>
                    <Avatar name="PaperLayer Support" size="sm" />
                  </div>
                  <Button
                    type="button"
                    className="mt-3"
                    onClick={() => setInThread(true)}
                  >
                    Start conversation <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>

                <div className="mt-5">
                  <h3 className="text-sm font-semibold tracking-tight">
                    Popular Articles
                  </h3>
                  <ul className="mt-1 divide-y divide-border">
                    {ARTICLES.map((article, i) => (
                      <li key={article.title}>
                        <button
                          type="button"
                          onClick={() => openArticle(i)}
                          className="flex w-full items-center gap-2 py-2.5 text-left text-sm text-body transition-colors hover:text-foreground"
                        >
                          <span className="flex-1">{article.title}</span>
                          <ChevronRight className="h-4 w-4 shrink-0 text-faint" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </section>
        )}
        <Button
          type="button"
          size="icon"
          onClick={() => setOpen((v) => !v)}
          className="h-14 w-14 rounded-full shadow-lg shadow-black/15 hover:bg-primary/90"
          aria-label={open ? "Close chat" : "Open chat"}
        >
          {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
        </Button>
      </div>
    </main>
  );
}
