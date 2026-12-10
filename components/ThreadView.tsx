"use client";

import { useState } from "react";
import {
  Bold,
  ChevronDown,
  Code2,
  CornerUpLeft,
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
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-500 dark:bg-slate-800 dark:text-slate-400">
          {message.body}
          <span className="ml-2 text-slate-400">{message.createdAt}</span>
        </span>
      </div>
    );
  }

  if (message.kind === "note") {
    return (
      <div className="flex items-end justify-end gap-2">
        <div className="w-full max-w-[82%] rounded-xl border border-amber-200 bg-amber-100 p-3.5 text-sm leading-relaxed text-slate-800 dark:border-amber-900/60 dark:bg-amber-950/50 dark:text-amber-100">
          <div className="whitespace-pre-wrap">{message.body}</div>
          <div className="mt-1.5 flex items-center justify-end gap-1 text-[11px] text-slate-500 dark:text-amber-300/70">
            <span>
              {message.author ? `${message.author} • ` : ""}
              {message.createdAt}
            </span>
            <Lock className="h-3 w-3" />
          </div>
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
          "max-w-[78%] rounded-xl p-3.5 text-sm leading-relaxed shadow-sm",
          isAgent
            ? "bg-blue-500 text-white"
            : "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100",
        )}
      >
        <div className="whitespace-pre-wrap">{message.body}</div>
        <div
          className={cn(
            "mt-1.5 text-[11px]",
            isAgent ? "text-blue-100" : "text-slate-400 dark:text-slate-500",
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
    <section className="flex h-full min-w-0 flex-1 flex-col bg-white dark:bg-slate-900">
      {/* Header */}
      <div className="border-b border-slate-200 px-4 py-2.5 dark:border-slate-800">
        <div className="flex items-center gap-3">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 md:hidden dark:hover:bg-slate-800"
              aria-label="Back to conversations"
            >
              ←
            </button>
          )}
          <Avatar name={contact.name} size="md" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <h2 className="truncate text-[15px] font-semibold">{contact.name}</h2>
              {(conversation.priority === "high" || conversation.priority === "urgent") && (
                <TriangleAlert className="h-4 w-4 shrink-0 text-amber-500" />
              )}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <ChannelIcon channel={inbox.channel} />
              <span className="truncate">{inbox.name}</span>
              <button
                type="button"
                onClick={onToggleDetails}
                className="shrink-0 text-blue-600 hover:underline dark:text-blue-400"
              >
                {showDetails ? "Close details" : "Show details"}
              </button>
            </div>
          </div>
          <button
            type="button"
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            title="Mute notifications (demo)"
          >
            <VolumeX className="h-4 w-4" />
          </button>
          <button
            type="button"
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            title="Share / open external (demo)"
          >
            <Share2 className="h-4 w-4" />
          </button>
          {conversation.status === "open" ? (
            <div className="flex overflow-hidden rounded-lg">
              <button
                type="button"
                onClick={onToggleResolve}
                className="flex items-center gap-1.5 bg-emerald-500 px-3.5 py-2 text-sm font-medium text-white hover:bg-emerald-600"
              >
                ✓ Resolve
              </button>
              <button
                type="button"
                onClick={onToggleResolve}
                className="flex items-center bg-emerald-600 px-1.5 text-white hover:bg-emerald-700"
                aria-label="Resolve options"
              >
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onToggleResolve}
              className="flex items-center gap-1.5 rounded-lg bg-slate-200 px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-100 dark:hover:bg-slate-600"
            >
              <RotateCcw className="h-4 w-4" /> Reopen
            </button>
          )}
        </div>
        <div className="-mb-px mt-2 flex gap-5">
          {(["messages", "dashboard"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={cn(
                "border-b-2 pb-1.5 text-sm",
                tab === t
                  ? "border-blue-600 font-medium text-blue-700 dark:border-blue-400 dark:text-blue-300"
                  : "border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100",
              )}
            >
              {t === "messages" ? "Messages" : "Customer Dashboard"}
            </button>
          ))}
        </div>
      </div>

      {tab === "dashboard" ? (
        <div className="flex flex-1 items-center justify-center p-8">
          <div className="max-w-sm rounded-xl border border-dashed border-slate-300 p-6 text-center dark:border-slate-700">
            <p className="text-sm font-medium">Customer Dashboard</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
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
          <div className="relative border-t border-slate-200 px-4 pb-3 pt-2 dark:border-slate-800">
            {showCanned && (
              <div className="absolute bottom-full left-4 z-10 mb-1 w-80 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg dark:border-slate-700 dark:bg-slate-800">
                <p className="border-b border-slate-100 px-3 py-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400 dark:border-slate-700">
                  Canned responses
                </p>
                {cannedResponses.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => pickCanned(c.id)}
                    className="block w-full px-3 py-2 text-left hover:bg-blue-50 dark:hover:bg-blue-950"
                  >
                    <span className="block text-sm font-medium">{c.title}</span>
                    <span className="block truncate text-xs text-slate-500 dark:text-slate-400">
                      {c.body}
                    </span>
                  </button>
                ))}
              </div>
            )}

            <div className="flex items-center gap-2">
              <div className="flex rounded-full bg-slate-100 p-0.5 dark:bg-slate-800">
                <button
                  type="button"
                  onClick={() => setMode("agent")}
                  className={cn(
                    "rounded-full px-3 py-1 text-sm",
                    mode === "agent"
                      ? "bg-white font-medium text-blue-700 shadow-sm dark:bg-slate-700 dark:text-blue-300"
                      : "text-slate-500 dark:text-slate-400",
                  )}
                >
                  Reply
                </button>
                <button
                  type="button"
                  onClick={() => setMode("note")}
                  className={cn(
                    "rounded-full px-3 py-1 text-sm",
                    mode === "note"
                      ? "bg-white font-medium text-amber-700 shadow-sm dark:bg-slate-700 dark:text-amber-300"
                      : "text-slate-500 dark:text-slate-400",
                  )}
                >
                  Private Note
                </button>
              </div>
              <span className="flex-1" />
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                title={expanded ? "Shrink composer" : "Expand composer"}
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-1.5 flex items-center gap-0.5 text-slate-400">
              {[Bold, Italic].map((Icon, i) => (
                <button key={i} type="button" className="rounded p-1.5 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800" title="Formatting (demo)">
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
              className="mt-1 w-full resize-none rounded-lg px-1 py-1 text-sm outline-none placeholder:text-slate-400 dark:bg-transparent"
            />

            <div className="flex items-center gap-1.5 pt-1">
              <button type="button" className="rounded-lg bg-slate-100 p-2 text-slate-500 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700" title="Emoji (demo)">
                <Smile className="h-4 w-4" />
              </button>
              <button type="button" className="rounded-lg bg-slate-100 p-2 text-slate-500 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700" title="Attach file — uploads via S3-compatible storage">
                <Paperclip className="h-4 w-4" />
              </button>
              <button type="button" className="rounded-lg bg-slate-100 p-2 text-slate-500 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700" title="Voice note (demo)">
                <Mic className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setDraft(
                    (prev) =>
                      prev ||
                      "Thanks for reaching out — I've looked into this and will update you here shortly.",
                  )
                }
                className="relative flex items-center gap-1.5 rounded-lg bg-violet-100 px-3 py-2 text-sm font-medium text-violet-700 hover:bg-violet-200 dark:bg-violet-950 dark:text-violet-300 dark:hover:bg-violet-900"
                title="Draft a suggested reply (AI provider optional, off in demo)"
              >
                <Sparkles className="h-4 w-4" /> AI Assist
                <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-blue-500" />
              </button>
              <span className="ml-auto hidden items-center gap-1 text-xs text-slate-400 sm:flex">
                <CornerUpLeft className="h-3 w-3" /> Demo — messages stay in this browser
              </span>
              <button
                type="button"
                onClick={send}
                disabled={!draft.trim()}
                className={cn(
                  "ml-auto flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-white sm:ml-0",
                  draft.trim()
                    ? "bg-blue-500 hover:bg-blue-600"
                    : "cursor-not-allowed bg-blue-300 dark:bg-blue-800",
                )}
              >
                Send (⌘ + ↵)
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
