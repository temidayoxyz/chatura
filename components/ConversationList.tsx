"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowDownWideNarrow,
  CornerUpLeft,
  Filter,
  Lock,
  Search,
  X,
} from "lucide-react";
import { Avatar } from "./Avatar";
import { ChannelIcon } from "./ChannelIcon";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import {
  contactById,
  currentUser,
  hasMention,
  inboxById,
  isUnattended,
  labelById,
  teamById,
} from "@/lib/data";
import type { Conversation, ConversationFilter, ConversationTab } from "@/lib/types";
import { cn, firstLine } from "@/lib/utils";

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
  initialFilter,
}: {
  conversations: Conversation[];
  selectedId: string;
  onSelect: (id: string) => void;
  initialFilter?: ConversationFilter;
}) {
  const [tab, setTab] = useState<ConversationTab>(initialFilter?.tab ?? "mine");
  const [query, setQuery] = useState("");

  const counts = useMemo(
    () => ({
      mine: conversations.filter(
        (c) => c.status === "open" && c.assigneeId === currentUser.id,
      ).length,
      unassigned: conversations.filter((c) => c.status === "open" && !c.assigneeId).length,
      all: conversations.length,
      mentions: conversations.filter((c) => c.status === "open" && hasMention(c)).length,
      unattended: conversations.filter(isUnattended).length,
    }),
    [conversations],
  );

  const filterChips: string[] = [];
  if (initialFilter?.inboxId)
    filterChips.push(`Inbox: ${inboxById(initialFilter.inboxId).name}`);
  if (initialFilter?.teamId)
    filterChips.push(`Team: ${teamById(initialFilter.teamId)?.name ?? initialFilter.teamId}`);
  if (initialFilter?.labelId)
    filterChips.push(`Label: ${labelById(initialFilter.labelId)?.name ?? initialFilter.labelId}`);
  if (initialFilter?.folder === "priority") filterChips.push("Folder: Priority Conversations");
  if (initialFilter?.folder === "leads") filterChips.push("Folder: Leads Inbox");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return conversations.filter((conv) => {
      switch (tab) {
        case "mine":
          if (conv.assigneeId !== currentUser.id) return false;
          break;
        case "unassigned":
          if (conv.assigneeId) return false;
          break;
        case "mentions":
          if (conv.status !== "open" || !hasMention(conv)) return false;
          break;
        case "unattended":
          if (!isUnattended(conv)) return false;
          break;
        case "all":
          break;
      }
      if (initialFilter?.inboxId && conv.inboxId !== initialFilter.inboxId) return false;
      if (initialFilter?.teamId && conv.teamId !== initialFilter.teamId) return false;
      if (initialFilter?.labelId && !conv.labelIds.includes(initialFilter.labelId))
        return false;
      if (initialFilter?.folder === "priority" && conv.priority !== "high" && conv.priority !== "urgent")
        return false;
      if (initialFilter?.folder === "leads" && !conv.labelIds.includes("lead"))
        return false;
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
  }, [conversations, tab, query, initialFilter]);

  const tabs: { id: ConversationTab; label: string; count: number }[] = [
    { id: "mine", label: "Mine", count: counts.mine },
    { id: "unassigned", label: "Unassigned", count: counts.unassigned },
    { id: "all", label: "All", count: counts.all },
    { id: "mentions", label: "Mentions", count: counts.mentions },
    { id: "unattended", label: "Unattended", count: counts.unattended },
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

      <div className="flex gap-3 overflow-x-auto border-b border-border px-4">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={cn(
              "-mb-px flex shrink-0 items-center gap-1.5 border-b-2 pb-2 text-[13px] transition-colors",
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
      </div>

      {filterChips.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 border-b border-border bg-background px-4 py-2">
          {filterChips.map((chip) => (
            <Badge key={chip} variant="secondary">
              {chip}
            </Badge>
          ))}
          <Link
            href="/?view=all"
            className="inline-flex items-center gap-1 rounded-sm px-1.5 py-0.5 text-xs font-medium text-body transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            <X className="h-3 w-3" /> Clear
          </Link>
        </div>
      )}

      <div className="scroll-slim flex-1 overflow-y-auto">
        {visible.length === 0 && (
          <div className="px-4 py-10 text-center">
            <p className="text-sm font-medium text-foreground">No conversations here</p>
            <p className="mt-1 text-sm text-mute">
              Nothing matches this view yet.
            </p>
            <Link
              href="/?view=all"
              className="mt-3 inline-flex items-center gap-1 rounded-sm border border-input bg-background px-2.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-accent"
            >
              <X className="h-3 w-3" /> Clear filters — show all
            </Link>
          </div>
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
