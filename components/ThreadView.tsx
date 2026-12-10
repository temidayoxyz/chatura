"use client";

import { useState } from "react";
import {
  Bold,
  Check,
  ChevronDown,
  Code2,
  Expand,
  Italic,
  Link2,
  List,
  ListOrdered,
  Lock,
  Maximize2,
  Mic,
  Paperclip,
  RotateCcw,
  Share2,
  Smile,
  Sparkles,
  TriangleAlert,
  Undo2,
  Redo2,
  VolumeX,
} from "lucide-react";
import { Avatar } from "./Avatar";
import { ChannelIcon } from "./ChannelIcon";
import { Button } from "./ui/button";
import { cannedResponses, contactById, inboxById } from "@/lib/data";
import type { Conversation, Message, MessageKind } from "@/lib/types";
import { cn } from "@/lib/utils";

function MessageBubble({
  message,
  contactName,
}: {
  message: Message;
  contactName: string;
}) {
  if (message.kind === "system") {
    return (
      <div className="flex justify-center">
        <span className="rounded-full bg-secondary px-3 py-1 text-xs text-mute">
          {message.body}
          <span className="ml-2 font-mono text-[10px] text-faint">{message.createdAt}</span>
        </span>
      </div>
    );
  }

  if (message.kind === "note") {
    return (
      <div className="flex items-end justify-end gap-2">
        <div className="w-full max-w-[82%] rounded-lg border border-border bg-card p-3.5 text-sm leading-relaxed text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-mute">
            <Lock className="h-3 w-3" />
            <span>Private note</span>
            <span className="ml-auto normal-case tracking-normal">
              {message.author ? `${message.author} · ` : ""}
              {message.createdAt}
            </span>
          </div>
          <div className="whitespace-pre-wrap">{message.body}</div>
        </div>
        {message.author && <Avatar name={message.author} size="xs" />}
      </div>
    );
  }

  const isAgent = message.kind === "agent";
  return (
    <div className={cn("flex items-end gap-2", isAgent ? "justify-end" : "justify-start")}>
      {!isAgent && <Avatar name={contactName} size="xs" />}
      <div
        className={cn(
          "max-w-[78%] rounded-lg p-3.5 text-sm leading-relaxed shadow-[0_1px_2px_rgba(0,0,0,0.04)]",
          isAgent
            ? "bg-primary text-primary-foreground"
            : "bg-secondary text-foreground",
        )}
      >
        <div className="whitespace-pre-wrap">{message.body}</div>
        <div
          className={cn(
            "mt-1.5 font-mono text-[10px]",
            isAgent ? "text-primary-foreground/70" : "text-faint",
          )}
        >
          {message.createdAt}
        </div>
      </div>
      {isAgent && message.author && <Avatar name={message.author} size="xs" />}
    </div>
  );
}

export function ThreadView({
  conversation,
  onSend,
  onToggleResolve,
  onToggleDetails,
  showDetails,
  onBack,
}: {
  conversation: Conversation;
  onSend: (kind: MessageKind, body: string) => void;
  onToggleResolve: () => void;
  onToggleDetails: () => void;
  showDetails: boolean;
  onBack?: () => void;
}) {
  const contact = contactById(conversation.contactId);
  const inbox = inboxById(conversation.inboxId);
  const [mode, setMode] = useState<"agent" | "note">("agent");
  const [draft, setDraft] = useState("");
  const [tab, setTab] = useState<"messages" | "dashboard">("messages");
  const [expanded, setExpanded] = useState(false);

  const showCanned = mode === "agent" && draft.trimStart().startsWith("/");

  function send() {
    const body = draft.trim();
    if (!body) return;
    onSend(mode === "note" ? "note" : "agent", body);
    setDraft("");
  }

  function pickCanned(id: string) {
    const canned = cannedResponses.find((c) => c.id === id);
    if (canned) setDraft(canned.body);
  }

  return (
    <section className="flex h-full min-w-0 flex-1 flex-col bg-card">
      {/* Header */}
      <div className="border-b border-border px-4 py-2.5">
        <div className="flex items-center gap-3">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="rounded-sm p-1.5 text-body transition-colors hover:bg-accent hover:text-accent-foreground md:hidden"
              aria-label="Back to conversations"
            >
              ←
            </button>
          )}
          <Avatar name={contact.name} size="md" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <h2 className="truncate text-[15px] font-semibold tracking-tight">
                {contact.name}
              </h2>
              {(conversation.priority === "high" || conversation.priority === "urgent") && (
                <TriangleAlert className="h-4 w-4 shrink-0 text-warning-deep" />
              )}
            </div>
            <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-mute">
              <ChannelIcon channel={inbox.channel} />
              <span className="truncate">{inbox.name}</span>
              <button
                type="button"
                onClick={onToggleDetails}
                className="shrink-0 font-sans text-xs normal-case tracking-normal text-foreground underline-offset-4 hover:underline"
              >
                {showDetails ? "Close details" : "Show details"}
              </button>
            </div>
          </div>
          <button
            type="button"
            className="rounded-sm p-2 text-faint transition-colors hover:bg-accent hover:text-accent-foreground"
            title="Mute notifications (demo)"
          >
            <VolumeX className="h-4 w-4" />
          </button>
          <button
            type="button"
            className="rounded-sm p-2 text-faint transition-colors hover:bg-accent hover:text-accent-foreground"
            title="Share / open external (demo)"
          >
            <Share2 className="h-4 w-4" />
          </button>
          {conversation.status === "open" ? (
            <div className="flex overflow-hidden rounded-sm">
              <Button
                type="button"
                onClick={onToggleResolve}
                className="rounded-r-none"
              >
                <Check className="h-4 w-4" /> Resolve
              </Button>
              <button
                type="button"
                onClick={onToggleResolve}
                className="flex items-center border-l border-primary-foreground/25 bg-primary px-1.5 text-primary-foreground transition-colors hover:bg-primary/90"
                aria-label="Resolve options"
              >
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <Button
              type="button"
              variant="secondary"
              onClick={onToggleResolve}
            >
              <RotateCcw className="h-4 w-4" /> Reopen
            </Button>
          )}
        </div>
        <div className="-mb-px mt-2 flex gap-5">
          {(["messages", "dashboard"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={cn(
                "border-b-2 pb-1.5 text-sm transition-colors",
                tab === t
                  ? "border-foreground font-medium text-foreground"
                  : "border-transparent text-mute hover:text-foreground",
              )}
            >
              {t === "messages" ? "Messages" : "Customer Dashboard"}
            </button>
          ))}
        </div>
      </div>

      {tab === "dashboard" ? (
        <div className="flex flex-1 items-center justify-center p-8">
          <div className="max-w-sm rounded-lg border border-dashed border-border p-6 text-center">
            <p className="text-sm font-semibold tracking-tight">Customer Dashboard</p>
            <p className="mt-1 text-sm text-mute">
              External dashboard apps (orders, account data) embed here per inbox — coming
              in a later phase.
            </p>
          </div>
        </div>
      ) : (
        <>
          {/* Messages */}
          <div className="scroll-slim flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {conversation.messages.map((msg) => (
              <MessageBubble key={msg.id} message={msg} contactName={contact.name} />
            ))}
          </div>

          {/* Composer */}
          <div className="relative border-t border-border px-4 pb-3 pt-2">
            {showCanned && (
              <div className="absolute bottom-full left-4 z-10 mb-1 w-80 overflow-hidden rounded-lg border border-border bg-popover text-popover-foreground shadow-lg shadow-black/5">
                <p className="border-b border-border px-3 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-faint">
                  Canned responses
                </p>
                {cannedResponses.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => pickCanned(c.id)}
                    className="block w-full px-3 py-2 text-left transition-colors hover:bg-accent"
                  >
                    <span className="block text-sm font-medium tracking-tight">{c.title}</span>
                    <span className="block truncate text-xs text-mute">{c.body}</span>
                  </button>
                ))}
              </div>
            )}

            <div className="flex items-center gap-2">
              <div className="flex rounded-full bg-secondary p-0.5">
                <button
                  type="button"
                  onClick={() => setMode("agent")}
                  className={cn(
                    "rounded-full px-3 py-1 text-sm transition-colors",
                    mode === "agent"
                      ? "bg-foreground font-medium text-background shadow-sm"
                      : "text-mute hover:text-foreground",
                  )}
                >
                  Reply
                </button>
                <button
                  type="button"
                  onClick={() => setMode("note")}
                  className={cn(
                    "rounded-full px-3 py-1 text-sm transition-colors",
                    mode === "note"
                      ? "bg-foreground font-medium text-background shadow-sm"
                      : "text-mute hover:text-foreground",
                  )}
                >
                  Private Note
                </button>
              </div>
              <span className="flex-1" />
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                className="rounded-sm p-1.5 text-faint transition-colors hover:bg-accent hover:text-accent-foreground"
                title={expanded ? "Shrink composer" : "Expand composer"}
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-1.5 flex items-center gap-0.5 text-faint">
              {[Bold, Italic].map((Icon, i) => (
                <button key={i} type="button" className="rounded-sm p-1.5 transition-colors hover:bg-accent hover:text-accent-foreground" title="Formatting (demo)">
                  <Icon className="h-4 w-4" />
                </button>
              ))}
              <Link2 className="mx-1 h-4 w-4" />
              <Undo2 className="h-4 w-4" />
              <Redo2 className="mx-1 h-4 w-4" />
              <List className="h-4 w-4" />
              <ListOrdered className="mx-1 h-4 w-4" />
              <Code2 className="h-4 w-4" />
            </div>

            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send();
                }
              }}
              rows={expanded ? 6 : 3}
              placeholder={
                mode === "note"
                  ? "Add a private note… @mention a teammate"
                  : "Shift + enter for new line. Start with '/' to select a Canned Response."
              }
              className="mt-1 w-full resize-none rounded-sm bg-transparent px-1 py-1 text-sm text-foreground outline-none placeholder:text-faint"
            />

            <div className="flex items-center gap-1.5 pt-1">
              <Button variant="ghost" size="icon" className="bg-secondary hover:bg-accent" title="Emoji (demo)" aria-label="Emoji">
                <Smile className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="bg-secondary hover:bg-accent" title="Attach file — uploads via S3-compatible storage" aria-label="Attach file">
                <Paperclip className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="bg-secondary hover:bg-accent" title="Voice note (demo)" aria-label="Voice note">
                <Mic className="h-4 w-4" />
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() =>
                  setDraft(
                    (prev) =>
                      prev ||
                      "Thanks for reaching out — I've looked into this and will update you here shortly.",
                  )
                }
                className="relative"
                title="Draft a suggested reply (AI provider optional, off in demo)"
              >
                <Sparkles className="h-4 w-4" /> AI Assist
                <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-foreground" />
              </Button>
              <span className="ml-auto hidden font-mono text-[10px] uppercase tracking-[0.08em] text-faint sm:flex">
                Demo — messages stay in this browser
              </span>
              <Button
                type="button"
                onClick={send}
                disabled={!draft.trim()}
                className="ml-auto sm:ml-0"
              >
                Send (⌘ + ↵)
              </Button>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
