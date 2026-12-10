"use client";

import { useMemo, useState } from "react";
import {
  ArrowDownWideNarrow,
  CornerUpLeft,
  Filter,
  Lock,
  Search,
} from "lucide-react";
import { Avatar } from "./Avatar";
import { ChannelIcon } from "./ChannelIcon";
import { contactById, currentUser, inboxById, labelById } from "@/lib/data";
import type { Conversation } from "@/lib/types";
import { cn, firstLine } from "@/lib/utils";

type Tab = "mine" | "unassigned" | "all";

function PriorityMark({ priority }: { priority: Conversation["priority"] }) {
  if (priority === "urgent") return <span className="font-bold text-red-600">!!!</span>;
  if (priority === "high") return <span className="font-bold text-red-500">!!</span>;
  if (priority === "medium") return <span className="font-semibold text-slate-400">!!</span>;
  return <span className="text-slate-300 dark:text-slate-600">!</span>;
}

export function ConversationList({
  conversations,
  selectedId,
  onSelect,
}: {
  conversations: Conversation[];
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  const [tab, setTab] = useState<Tab>("mine");
  const [query, setQuery] = useState("");

  const counts = useMemo(
    () => ({
      mine: conversations.filter(
        (c) => c.status === "open" && c.assigneeId === currentUser.id,
      ).length,
      unassigned: conversations.filter((c) => c.status === "open" && !c.assigneeId).length,
      all: conversations.filter((c) => c.status === "open").length,
    }),
    [conversations],
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return conversations.filter((conv) => {
      if (tab === "mine" && conv.assigneeId !== currentUser.id) return false;
      if (tab === "unassigned" && conv.assigneeId) return false;
      if (!q) return true;
      const contact = contactById(conv.contactId);
      const inbox = inboxById(conv.inboxId);
      const last = conv.messages[conv.messages.length - 1];
      const haystack = [
        contact.name,
        inbox.name,
        last?.body ?? "",
        ...conv.labelIds.map((id) => labelById(id)?.name ?? ""),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [conversations, tab, query]);

  const tabs: { id: Tab; label: string; count: number }[] = [
    { id: "mine", label: "Mine", count: counts.mine },
    { id: "unassigned", label: "Unassigned", count: counts.unassigned },
    { id: "all", label: "All", count: counts.all },
  ];

  return (
    <section className="flex h-full w-full flex-col bg-white md:w-[320px] md:shrink-0 md:border-r md:border-slate-200 dark:bg-slate-900 dark:md:border-slate-800">
      <div className="px-4 pb-2 pt-3">
        <label className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-slate-500 focus-within:border-blue-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
          <Search className="h-4 w-4 shrink-0" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400 dark:text-slate-100"
            placeholder="Search for messages in conversations"
          />
        </label>
      </div>

      <div className="flex items-center gap-2 px-4 pb-1">
        <h1 className="text-lg font-semibold">Conversations</h1>
        <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[11px] font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-400">
          Open
        </span>
        <span className="ml-auto flex gap-1">
          <button
            type="button"
            className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            title="Filter (demo)"
          >
            <Filter className="h-4 w-4" />
          </button>
          <button
            type="button"
            className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            title="Sort (demo)"
          >
            <ArrowDownWideNarrow className="h-4 w-4" />
          </button>
        </span>
      </div>

      <div className="flex gap-4 border-b border-slate-200 px-4 dark:border-slate-800">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={cn(
              "-mb-px flex items-center gap-1.5 border-b-2 pb-2 text-sm",
              tab === t.id
                ? "border-blue-600 font-medium text-blue-700 dark:border-blue-400 dark:text-blue-300"
                : "border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100",
            )}
          >
            {t.label}
            <span
              className={cn(
                "rounded-full px-1.5 py-0.5 text-[11px] leading-none",
                tab === t.id
                  ? "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
                  : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400",
              )}
            >
              {t.count}
            </span>
          </button>
        ))}
        <span className="ml-auto hidden pb-2 text-[11px] text-slate-400 xl:block">
          Search all conversations…
        </span>
      </div>

      <div className="scroll-slim flex-1 overflow-y-auto">
        {visible.length === 0 && (
          <p className="px-4 py-10 text-center text-sm text-slate-400">
            No conversations here.
          </p>
        )}
        {visible.map((conv) => {
          const contact = contactById(conv.contactId);
          const inbox = inboxById(conv.inboxId);
          const last = conv.messages[conv.messages.length - 1];
          const selected = conv.id === selectedId;
          return (
            <button
              key={conv.id}
              type="button"
              onClick={() => onSelect(conv.id)}
              className={cn(
                "w-full border-b border-slate-100 px-4 py-3 text-left transition-colors dark:border-slate-800",
                selected
                  ? "border-l-2 border-l-blue-600 bg-blue-50/70 dark:bg-blue-950/40"
                  : "border-l-2 border-l-transparent hover:bg-slate-50 dark:hover:bg-slate-800/60",
              )}
            >
              <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                <ChannelIcon channel={inbox.channel} />
                <span className="flex-1 truncate">{inbox.name}</span>
                <PriorityMark priority={conv.priority} />
              </div>
              <div className="mt-1.5 flex items-start gap-2.5">
                <Avatar name={contact.name} size="md" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-2">
                    <span className="truncate text-sm font-semibold">{contact.name}</span>
                    <span className="ml-auto shrink-0 text-[11px] text-slate-400">
                      {conv.updatedAt}
                    </span>
                  </div>
                  <div className="mt-0.5 flex items-start gap-1.5">
                    {last?.kind === "note" ? (
                      <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                    ) : last?.kind === "agent" ? (
                      <CornerUpLeft className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                    ) : null}
                    <span className="flex-1 truncate text-[13px] text-slate-500 dark:text-slate-400">
                      {last ? firstLine(last.body) : ""}
                    </span>
                    {conv.unread > 0 && (
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-[11px] font-semibold text-white">
                        {conv.unread}
                      </span>
                    )}
                  </div>
                  {conv.labelIds.length > 0 && (
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {conv.labelIds.slice(0, 3).map((id) => {
                        const label = labelById(id);
                        if (!label) return null;
                        return (
                          <span
                            key={id}
                            className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-1.5 py-0.5 text-[11px] text-slate-600 dark:border-slate-700 dark:text-slate-300"
                          >
                            <span
                              className="h-2 w-2 rounded-[2px]"
                              style={{ backgroundColor: label.color }}
                            />
                            {label.name}
                          </span>
                        );
                      })}
                      {conv.status === "resolved" && (
                        <span className="rounded-md bg-emerald-100 px-1.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                          Resolved
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        className="py-2.5 text-sm text-blue-600 hover:underline dark:text-blue-400"
      >
        Load more conversations
      </button>
    </section>
  );
}
