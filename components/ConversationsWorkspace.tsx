"use client";

import { useCallback, useState } from "react";
import { ContactPanel } from "./ContactPanel";
import { ConversationList } from "./ConversationList";
import { ThreadView } from "./ThreadView";
import {
  cannedResponses,
  conversations as seedConversations,
  currentUser,
  hasMention,
  isUnattended,
} from "@/lib/data";
import type {
  Conversation,
  ConversationFilter,
  Macro,
  MessageKind,
  Priority,
} from "@/lib/types";
import { cn } from "@/lib/utils";

function patchConversation(
  list: Conversation[],
  id: string,
  patch: Partial<Conversation>,
) {
  return list.map((c) => (c.id === id ? { ...c, ...patch } : c));
}

function matchesFilter(conv: Conversation, filter?: ConversationFilter) {
  if (!filter) return true;
  switch (filter.tab) {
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
    default:
      break;
  }
  if (filter.inboxId && conv.inboxId !== filter.inboxId) return false;
  if (filter.teamId && conv.teamId !== filter.teamId) return false;
  if (filter.labelId && !conv.labelIds.includes(filter.labelId)) return false;
  if (filter.folder === "priority" && conv.priority !== "high" && conv.priority !== "urgent")
    return false;
  if (filter.folder === "leads" && !conv.labelIds.includes("lead")) return false;
  return true;
}

export function ConversationsWorkspace({
  initialFilter,
}: {
  initialFilter?: ConversationFilter;
}) {
  const [conversations, setConversations] = useState<Conversation[]>(seedConversations);
  const [selectedId, setSelectedId] = useState(
    () =>
      seedConversations.find((c) => matchesFilter(c, initialFilter))?.id ??
      seedConversations[0].id,
  );
  const [showDetails, setShowDetails] = useState(true);
  const [mobileView, setMobileView] = useState<"list" | "thread">("list");

  const selected =
    conversations.find((c) => c.id === selectedId) ?? conversations[0];

  const update = useCallback(
    (patch: Partial<Conversation>) => {
      setConversations((list) => patchConversation(list, selected.id, patch));
    },
    [selected.id],
  );

  const sendMessage = useCallback(
    (kind: MessageKind, body: string) => {
      setConversations((list) =>
        list.map((c) =>
          c.id !== selected.id
            ? c
            : {
                ...c,
                unread: 0,
                updatedAt: "now",
                messages: [
                  ...c.messages,
                  {
                    id: `msg-${Date.now()}`,
                    kind,
                    body,
                    createdAt: "Just now",
                    author: currentUser.name,
                  },
                ],
              },
        ),
      );
    },
    [selected.id],
  );

  const applyMacro = useCallback(
    (macro: Macro) => {
      if (macro.id === "macro-resolve") {
        const canned = cannedResponses.find((c) => c.id === "canned-resolved");
        if (canned) sendMessage("agent", canned.body);
        update({ status: "resolved" });
      } else if (macro.id === "macro-billing") {
        update({
          labelIds: Array.from(new Set([...selected.labelIds, "billing", "ops-handover"])),
        });
      } else if (macro.id === "macro-engineering") {
        update({ teamId: "team-engineering" });
      }
    },
    [selected.labelIds, sendMessage, update],
  );

  function selectConversation(id: string) {
    setSelectedId(id);
    setMobileView("thread");
    setConversations((list) =>
      list.map((c) => (c.id === id ? { ...c, unread: 0 } : c)),
    );
  }

  return (
    <div className="flex min-h-0 flex-1">
      <div
        className={cn(
          "min-h-0 w-full md:w-auto",
          mobileView === "thread" ? "hidden md:block" : "block",
        )}
      >
        <ConversationList
          conversations={conversations}
          selectedId={selected.id}
          onSelect={selectConversation}
          initialFilter={initialFilter}
        />
      </div>

      <div
        className={cn(
          "min-h-0 min-w-0 flex-1",
          mobileView === "list" ? "hidden md:block" : "block",
        )}
      >
        <ThreadView
          conversation={selected}
          onSend={sendMessage}
          onToggleResolve={() =>
            update({
              status: selected.status === "open" ? "resolved" : "open",
            })
          }
          onToggleDetails={() => setShowDetails((v) => !v)}
          showDetails={showDetails}
          onBack={() => setMobileView("list")}
        />
      </div>

      {showDetails && (
        <ContactPanel
          conversation={selected}
          allConversations={conversations}
          onAssignAgent={(agentId) => update({ assigneeId: agentId })}
          onAssignTeam={(teamId) => update({ teamId })}
          onPriority={(priority: Priority) => update({ priority })}
          onAddLabel={(labelId) =>
            update({
              labelIds: Array.from(new Set([...selected.labelIds, labelId])),
            })
          }
          onRemoveLabel={(labelId) =>
            update({
              labelIds: selected.labelIds.filter((id) => id !== labelId),
            })
          }
          onMacro={applyMacro}
          onSelectConversation={selectConversation}
        />
      )}
    </div>
  );
}
