"use client";

import { useState, type ReactNode } from "react";
import {
  Building2,
  ChevronDown,
  Copy,
  ExternalLink,
  Forward,
  Info,
  Mail,
  MapPin,
  MessageSquare,
  PenLine,
  Phone,
  Plus,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { Avatar } from "./Avatar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  agents,
  contactById,
  inboxById,
  labelById,
  labels,
  macros,
  teamById,
  teams,
} from "@/lib/data";
import type { Conversation, Macro, Priority } from "@/lib/types";
import { cn } from "@/lib/utils";

function Section({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-border">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center px-4 py-3 text-sm font-semibold tracking-tight transition-colors hover:bg-accent"
      >
        {title}
        <Plus
          className={cn(
            "ml-auto h-4 w-4 text-mute transition-transform",
            open && "rotate-45",
          )}
        />
      </button>
      {open && <div className="px-4 pb-4">{children}</div>}
    </div>
  );
}

const selectClass =
  "w-full rounded-sm border border-input bg-card px-3 py-2 text-sm text-foreground shadow-none outline-none transition-shadow focus:ring-2 focus:ring-ring/25";

export function ContactPanel({
  conversation,
  allConversations,
  onAssignAgent,
  onAssignTeam,
  onPriority,
  onAddLabel,
  onRemoveLabel,
  onMacro,
  onSelectConversation,
}: {
  conversation: Conversation;
  allConversations: Conversation[];
  onAssignAgent: (agentId: string | null) => void;
  onAssignTeam: (teamId: string | null) => void;
  onPriority: (priority: Priority) => void;
  onAddLabel: (labelId: string) => void;
  onRemoveLabel: (labelId: string) => void;
  onMacro: (macro: Macro) => void;
  onSelectConversation: (id: string) => void;
}) {
  const contact = contactById(conversation.contactId);
  const inbox = inboxById(conversation.inboxId);
  const team = teamById(conversation.teamId);
  const [panelTab, setPanelTab] = useState<"contact" | "copilot">("contact");
  const [pendingLabel, setPendingLabel] = useState("");
  const availableLabels = labels.filter((l) => !conversation.labelIds.includes(l.id));
  const previous = allConversations.filter(
    (c) => c.contactId === contact.id && c.id !== conversation.id,
  );

  return (
    <aside className="scroll-slim hidden h-full w-[320px] shrink-0 overflow-y-auto border-l border-border bg-background xl:block">
      <div className="sticky top-0 z-10 flex gap-1 border-b border-border bg-card p-2">
        {(["contact", "copilot"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setPanelTab(t)}
            className={cn(
              "flex-1 rounded-sm px-3 py-1.5 text-sm transition-colors",
              panelTab === t
                ? "bg-secondary font-medium text-foreground"
                : "text-mute hover:bg-accent hover:text-accent-foreground",
            )}
          >
            {t === "copilot" ? (
              <span className="inline-flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5" /> Copilot
              </span>
            ) : (
              "Contact"
            )}
          </button>
        ))}
      </div>

      {panelTab === "copilot" ? (
        <div className="p-4">
          <div className="rounded-lg border border-border bg-card p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
            <p className="flex items-center gap-1.5 text-sm font-semibold tracking-tight">
              <Sparkles className="h-4 w-4 text-foreground" /> Captain-style assist
            </p>
            <p className="mt-1 text-sm leading-relaxed text-body">
              AI suggestions are optional and off in this demo. When a model provider key
              is configured, suggested replies and help-article answers appear here.
            </p>
          </div>
        </div>
      ) : (
        <>
          {/* Contact card */}
          <div className="border-b border-border px-4 py-4">
            <div className="flex items-start gap-3">
              <Avatar name={contact.name} size="lg" />
              <div className="min-w-0 flex-1 pt-1">
                <p className="flex items-center gap-1.5 font-semibold tracking-tight">
                  <span className="truncate">{contact.name}</span>
                  <Info className="h-4 w-4 shrink-0 text-faint" />
                  <ExternalLink className="h-4 w-4 shrink-0 text-faint" />
                </p>
                {contact.title && (
                  <p className="truncate text-sm text-mute">{contact.title}</p>
                )}
              </div>
            </div>

            <div className="mt-3 space-y-2 text-sm text-body">
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-faint" />
                <span className="flex-1 truncate">{contact.email}</span>
                <Copy className="h-3.5 w-3.5 text-faint" />
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-faint" />
                <span className="flex-1">{contact.phone}</span>
                <Copy className="h-3.5 w-3.5 text-faint" />
              </p>
              {contact.company && (
                <p className="flex items-center gap-2">
                  <Building2 className="h-4 w-4 shrink-0 text-faint" />
                  {contact.company}
                </p>
              )}
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-faint" />
                {contact.city}, {contact.country}
              </p>
            </div>

            <div className="mt-3 flex gap-2">
              <Button size="icon" title="Message (demo)" aria-label="Message">
                <MessageSquare className="h-4 w-4" />
              </Button>
              <Button
                variant="secondary"
                size="icon"
                title="Edit contact (demo)"
                aria-label="Edit contact"
              >
                <PenLine className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                title="Forward (demo)"
                aria-label="Forward"
              >
                <Forward className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-destructive hover:bg-secondary hover:text-destructive"
                title="Delete (demo)"
                aria-label="Delete"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Conversation actions */}
          <div className="space-y-4 border-b border-border px-4 py-4">
            <h3 className="text-sm font-semibold tracking-tight">Conversation Actions</h3>

            <label className="block">
              <span className="mb-1.5 block font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-mute">
                Assigned Agent
              </span>
              <select
                className={selectClass}
                value={conversation.assigneeId ?? ""}
                onChange={(e) => onAssignAgent(e.target.value || null)}
              >
                <option value="">Unassigned</option>
                {agents.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-1.5 block font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-mute">
                Assigned Team
              </span>
              <span className="relative block">
                <select
                  className={cn(selectClass, "appearance-none pr-9")}
                  value={conversation.teamId ?? ""}
                  onChange={(e) => onAssignTeam(e.target.value || null)}
                >
                  <option value="">No team</option>
                  {teams.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
              </span>
              {team && (
                <Badge variant="secondary" className="mt-1.5">
                  {team.name}
                </Badge>
              )}
            </label>

            <label className="block">
              <span className="mb-1.5 block font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-mute">
                Priority
              </span>
              <select
                className={selectClass}
                value={conversation.priority}
                onChange={(e) => onPriority(e.target.value as Priority)}
              >
                <option value="low">! Low</option>
                <option value="medium">!! Medium</option>
                <option value="high">!! High</option>
                <option value="urgent">!!! Urgent</option>
              </select>
            </label>

            <div>
              <span className="mb-1.5 block font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-mute">
                Conversation Labels
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {conversation.labelIds.map((id) => {
                  const label = labelById(id);
                  if (!label) return null;
                  return (
                    <Badge key={id} variant="outline">
                      <span
                        className="h-2 w-2 rounded-[2px]"
                        style={{ backgroundColor: label.color }}
                      />
                      {label.name}
                      <button
                        type="button"
                        onClick={() => onRemoveLabel(id)}
                        aria-label={`Remove ${label.name}`}
                        className="text-faint transition-colors hover:text-foreground"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  );
                })}
                {availableLabels.length > 0 && (
                  <span className="flex items-center gap-1">
                    <select
                      className="rounded-sm border border-dashed border-input bg-background px-1.5 py-1 text-xs text-body outline-none focus:ring-2 focus:ring-ring/25"
                      value={pendingLabel}
                      onChange={(e) => setPendingLabel(e.target.value)}
                      aria-label="Choose a label to add"
                    >
                      <option value="">+ Add Labels</option>
                      {availableLabels.map((l) => (
                        <option key={l.id} value={l.id}>
                          {l.name}
                        </option>
                      ))}
                    </select>
                    {pendingLabel && (
                      <Button
                        size="sm"
                        className="h-7 px-2 text-xs"
                        onClick={() => {
                          onAddLabel(pendingLabel);
                          setPendingLabel("");
                        }}
                      >
                        Add
                      </Button>
                    )}
                  </span>
                )}
              </div>
            </div>
          </div>

          <Section title="Conversation participants">
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Avatar name={contact.name} size="sm" /> {contact.name}{" "}
                <span className="text-mute">(customer)</span>
              </li>
              {agents
                .filter((a) => a.id === conversation.assigneeId)
                .map((a) => (
                  <li key={a.id} className="flex items-center gap-2">
                    <Avatar name={a.name} size="sm" /> {a.name}{" "}
                    <span className="text-mute">(assignee)</span>
                  </li>
                ))}
            </ul>
          </Section>

          <Section title="Macros">
            <ul className="space-y-1.5">
              {macros.map((macro) => (
                <li key={macro.id}>
                  <button
                    type="button"
                    onClick={() => onMacro(macro)}
                    className="w-full rounded-sm border border-border bg-card px-3 py-2 text-left shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-colors hover:border-foreground/40 hover:bg-accent"
                  >
                    <span className="block text-sm font-medium tracking-tight">{macro.title}</span>
                    <span className="block text-xs text-mute">{macro.description}</span>
                  </button>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Contact Attributes">
            <dl className="space-y-1.5 text-sm">
              {[
                ["Source", inbox.name],
                ["Contact ID", contact.id],
                ["Language", "English"],
                ["Signed up", "—"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-3">
                  <dt className="text-mute">{k}</dt>
                  <dd className="truncate font-medium text-foreground">{v}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section title="Conversation Information">
            <dl className="space-y-1.5 text-sm">
              {[
                ["Conversation ID", conversation.id],
                ["Status", conversation.status],
                ["Inbox", inbox.name],
                ["Last activity", conversation.updatedAt],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-3">
                  <dt className="text-mute">{k}</dt>
                  <dd className="truncate font-medium text-foreground">{v}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section title="Previous Conversations">
            {previous.length === 0 ? (
              <p className="text-sm leading-relaxed text-mute">
                There are no previous conversations associated with this contact.
              </p>
            ) : (
              <ul className="space-y-1.5">
                {previous.map((c) => (
                  <li key={c.id}>
                    <button
                      type="button"
                      onClick={() => onSelectConversation(c.id)}
                      className="w-full rounded-sm border border-border bg-card px-3 py-2 text-left text-sm shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-colors hover:border-foreground/40 hover:bg-accent"
                    >
                      {inboxById(c.inboxId).name} · {c.status}
                      <span className="block truncate text-xs text-mute">
                        {c.messages[c.messages.length - 1]?.body.split("\n")[0]}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </Section>
        </>
      )}
    </aside>
  );
}
