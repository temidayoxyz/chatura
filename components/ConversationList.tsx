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
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { contactById, currentUser, inboxById, labelById } from "@/lib/data";
import type { Conversation } from "@/lib/types";
import { cn, firstLine } from "@/lib/utils";

type Tab = "mine" | "unassigned" | "all";

function PriorityMark({ priority }: { priority: Conversation["priority"] }) {
  if (priority === "urgent") return <span className="font-bold text-destructive">!!!</span>;
  if (priority === "high") return <span className="font-bold text-foreground">!!</span>;
  if (priority === "medium") return <span className="font-semibold text-mute">!!</span>;
  return <span className="text-faint">!</span>;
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
    <section className="flex h-full w-full flex-col bg-card md:w-[320px] md:shrink-0 md:border-r md:border-border">
      <div className="px-4 pb-2 pt-3">
        <label className="relative block">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="bg-background pl-8"
            placeholder="Search for messages in conversations"
          />
        </label>
      </div>

      <div className="flex items-center gap-2 px-4 pb-1">
        <h1 className="text-lg font-semibold tracking-tight">Conversations</h1>
        <span className="rounded-sm bg-secondary px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-mute">
          Open
        </span>
        <span className="ml-auto flex gap-1">
          <button
            type="button"
            className="rounded-sm p-1.5 text-faint transition-colors hover:bg-accent hover:text-accent-foreground"
            title="Filter (demo)"
          >
            <Filter className="h-4 w-4" />
          </button>
          <button
            type="button"
            className="rounded-sm p-1.5 text-faint transition-colors hover:bg-accent hover:text-accent-foreground"
            title="Sort (demo)"
          >
            <ArrowDownWideNarrow className="h-4 w-4" />
          </button>
        </span>
      </div>

      <div className="flex gap-4 border-b border-border px-4">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={cn(
              "-mb-px flex items-center gap-1.5 border-b-2 pb-2 text-sm transition-colors",
              tab === t.id
                ? "border-foreground font-medium text-foreground"
                : "border-transparent text-mute hover:text-foreground",
            )}
          >
            {t.label}
            <span
              className={cn(
                "rounded-full px-1.5 py-0.5 font-mono text-[10px] leading-none",
                tab === t.id
                  ? "bg-foreground text-background"
                  : "bg-secondary text-mute",
              )}
            >
              {t.count}
            </span>
          </button>
        ))}
        <span className="ml-auto hidden pb-2 font-mono text-[10px] uppercase tracking-[0.08em] text-faint xl:block">
          All conversations
        </span>
      </div>

      <div className="scroll-slim flex-1 overflow-y-auto">
        {visible.length === 0 && (
          <p className="px-4 py-10 text-center text-sm text-mute">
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
                "w-full border-b border-border px-4 py-3 text-left transition-colors",
                selected
                  ? "border-l-2 border-l-foreground bg-secondary"
                  : "border-l-2 border-l-transparent hover:bg-accent",
              )}
            >
              <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-mute">
                <ChannelIcon channel={inbox.channel} />
                <span className="flex-1 truncate">{inbox.name}</span>
                <PriorityMark priority={conv.priority} />
              </div>
              <div className="mt-1.5 flex items-start gap-2.5">
                <Avatar name={contact.name} size="md" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-2">
                    <span className="truncate text-sm font-semibold tracking-tight">
                      {contact.name}
                    </span>
                    <span className="ml-auto shrink-0 font-mono text-[10px] text-faint">
                      {conv.updatedAt}
                    </span>
                  </div>
                  <div className="mt-0.5 flex items-start gap-1.5">
                    {last?.kind === "note" ? (
                      <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-faint" />
                    ) : last?.kind === "agent" ? (
                      <CornerUpLeft className="mt-0.5 h-3.5 w-3.5 shrink-0 text-faint" />
                    ) : null}
                    <span className="flex-1 truncate text-[13px] text-body">
                      {last ? firstLine(last.body) : ""}
                    </span>
                    {conv.unread > 0 && (
                      <span className="flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-foreground px-1 font-mono text-[10px] font-semibold text-background">
                        {conv.unread}
                      </span>
                    )}
                  </div>
                  {(conv.labelIds.length > 0 || conv.status === "resolved") && (
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {conv.labelIds.slice(0, 3).map((id) => {
                        const label = labelById(id);
                        if (!label) return null;
                        return (
                          <Badge key={id} variant="outline">
                            <span
                              className="h-2 w-2 rounded-[2px]"
                              style={{ backgroundColor: label.color }}
                            />
                            {label.name}
                          </Badge>
                        );
                      })}
                      {conv.status === "resolved" && (
                        <Badge variant="secondary">Resolved</Badge>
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
        className="py-2.5 text-sm font-medium text-foreground hover:underline"
      >
        Load more conversations
      </button>
    </section>
  );
}
