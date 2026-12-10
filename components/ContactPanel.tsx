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
    <div className="border-b border-slate-200 dark:border-slate-800">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center px-4 py-3 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800/60"
      >
        {title}
        <span className="ml-auto flex items-center gap-1 text-blue-600 dark:text-blue-400">
          <Plus className={cn("h-4 w-4 transition-transform", open && "rotate-45")} />
        </span>
      </button>
      {open && <div className="px-4 pb-4">{children}</div>}
    </div>
  );
}

const selectClass =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-400 dark:border-slate-700 dark:bg-slate-800";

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
    <aside className="scroll-slim hidden h-full w-[320px] shrink-0 overflow-y-auto border-l border-slate-200 bg-slate-50 xl:block dark:border-slate-800 dark:bg-slate-900/60">
      <div className="sticky top-0 z-10 flex gap-1 border-b border-slate-200 bg-white p-2 dark:border-slate-800 dark:bg-slate-900">
        {(["contact", "copilot"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setPanelTab(t)}
            className={cn(
              "flex-1 rounded-lg px-3 py-1.5 text-sm capitalize",
              panelTab === t
                ? "bg-blue-50 font-medium text-blue-700 dark:bg-blue-950 dark:text-blue-300"
                : "text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800",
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
          <div className="rounded-xl border border-violet-200 bg-violet-50 p-4 dark:border-violet-900 dark:bg-violet-950/40">
            <p className="flex items-center gap-1.5 text-sm font-medium text-violet-800 dark:text-violet-200">
              <Sparkles className="h-4 w-4" /> Captain-style assist
            </p>
            <p className="mt-1 text-sm text-violet-700 dark:text-violet-300">
              AI suggestions are optional and off in this demo. When a model provider key
              is configured, suggested replies and help-article answers appear here.
            </p>
          </div>
        </div>
      ) : (
        <>
          {/* Contact card */}
          <div className="border-b border-slate-200 px-4 py-4 dark:border-slate-800">
            <div className="flex items-start gap-3">
              <Avatar name={contact.name} size="lg" />
              <div className="min-w-0 flex-1 pt-1">
                <p className="flex items-center gap-1.5 font-semibold">
                  <span className="truncate">{contact.name}</span>
                  <Info className="h-4 w-4 shrink-0 text-slate-400" />
                  <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" />
                </p>
                {contact.title && (
                  <p className="truncate text-sm text-slate-500 dark:text-slate-400">
                    {contact.title}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-slate-400" />
                <span className="flex-1 truncate">{contact.email}</span>
                <Copy className="h-3.5 w-3.5 text-slate-300" />
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-slate-400" />
                <span className="flex-1">{contact.phone}</span>
                <Copy className="h-3.5 w-3.5 text-slate-300" />
              </p>
              {contact.company && (
                <p className="flex items-center gap-2">
                  <Building2 className="h-4 w-4 shrink-0 text-slate-400" />
                  {contact.company}
                </p>
              )}
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-slate-400" />
                {contact.city}, {contact.country}
              </p>
            </div>

            <div className="mt-3 flex gap-2">
              <button
                type="button"
                className="rounded-lg bg-blue-600 p-2 text-white hover:bg-blue-700"
                title="Message (demo)"
              >
                <MessageSquare className="h-4 w-4" />
              </button>
              <button
                type="button"
                className="rounded-lg bg-blue-50 p-2 text-blue-700 hover:bg-blue-100 dark:bg-blue-950 dark:text-blue-300"
                title="Edit contact (demo)"
              >
                <PenLine className="h-4 w-4" />
              </button>
              <button
                type="button"
                className="rounded-lg bg-slate-200 p-2 text-slate-600 hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-300"
                title="Forward (demo)"
              >
                <Forward className="h-4 w-4" />
              </button>
              <button
                type="button"
                className="rounded-lg bg-red-50 p-2 text-red-500 hover:bg-red-100 dark:bg-red-950/50 dark:text-red-400"
                title="Delete (demo)"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Conversation actions */}
          <div className="space-y-4 border-b border-slate-200 px-4 py-4 dark:border-slate-800">
            <h3 className="text-sm font-semibold">Conversation Actions</h3>

            <label className="block">
              <span className="mb-1.5 block text-sm text-slate-600 dark:text-slate-300">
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
              <span className="mb-1.5 block text-sm text-slate-600 dark:text-slate-300">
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
                      {t.emoji} {t.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              </span>
              {team && (
                <span className="mt-1.5 inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2 py-0.5 text-xs text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                  {team.emoji} {team.name}
                </span>
              )}
            </label>

            <label className="block">
              <span className="mb-1.5 block text-sm text-slate-600 dark:text-slate-300">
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
              <span className="mb-1.5 block text-sm text-slate-600 dark:text-slate-300">
                Conversation Labels
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {conversation.labelIds.map((id) => {
                  const label = labelById(id);
                  if (!label) return null;
                  return (
                    <span
                      key={id}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-1.5 py-0.5 text-xs dark:border-slate-700 dark:bg-slate-800"
                    >
                      <span
                        className="h-2 w-2 rounded-[2px]"
                        style={{ backgroundColor: label.color }}
                      />
                      {label.name}
                      <button
                        type="button"
                        onClick={() => onRemoveLabel(id)}
                        aria-label={`Remove ${label.name}`}
                        className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  );
                })}
                {availableLabels.length > 0 && (
                  <span className="flex items-center gap-1">
                    <select
                      className="rounded-md border border-dashed border-blue-300 bg-blue-50 px-1.5 py-1 text-xs text-blue-700 outline-none dark:border-blue-800 dark:bg-blue-950 dark:text-blue-300"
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
                      <button
                        type="button"
                        className="rounded-md bg-blue-600 px-2 py-1 text-xs font-medium text-white hover:bg-blue-700"
                        onClick={() => {
                          onAddLabel(pendingLabel);
                          setPendingLabel("");
                        }}
                      >
                        Add
                      </button>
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
                <span className="text-slate-400">(customer)</span>
              </li>
              {agents
                .filter((a) => a.id === conversation.assigneeId)
                .map((a) => (
                  <li key={a.id} className="flex items-center gap-2">
                    <Avatar name={a.name} size="sm" /> {a.name}{" "}
                    <span className="text-slate-400">(assignee)</span>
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
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-left hover:border-blue-300 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-blue-600"
                  >
                    <span className="block text-sm font-medium">{macro.title}</span>
                    <span className="block text-xs text-slate-500 dark:text-slate-400">
                      {macro.description}
                    </span>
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
                  <dt className="text-slate-500 dark:text-slate-400">{k}</dt>
                  <dd className="truncate font-medium">{v}</dd>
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
                  <dt className="text-slate-500 dark:text-slate-400">{k}</dt>
                  <dd className="truncate font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section title="Previous Conversations">
            {previous.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                There are no previous conversations associated with this contact.
              </p>
            ) : (
              <ul className="space-y-1.5">
                {previous.map((c) => (
                  <li key={c.id}>
                    <button
                      type="button"
                      onClick={() => onSelectConversation(c.id)}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-left text-sm hover:border-blue-300 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-blue-600"
                    >
                      {inboxById(c.inboxId).name} · {c.status}
                      <span className="block truncate text-xs text-slate-500 dark:text-slate-400">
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
