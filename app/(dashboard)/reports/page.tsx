import { ChartColumn } from "lucide-react";
import {
  conversations,
  hasMention,
  inboxes,
  isUnattended,
} from "@/lib/data";
import type { Priority } from "@/lib/types";

const PRIORITIES: { id: Priority; label: string }[] = [
  { id: "urgent", label: "Urgent" },
  { id: "high", label: "High" },
  { id: "medium", label: "Medium" },
  { id: "low", label: "Low" },
];

export default function ReportsPage() {
  const open = conversations.filter((c) => c.status === "open");
  const stats = [
    { label: "Open conversations", value: open.length },
    { label: "Unassigned", value: open.filter((c) => !c.assigneeId).length },
    {
      label: "Mentions",
      value: open.filter(hasMention).length,
    },
    { label: "Unattended", value: conversations.filter(isUnattended).length },
    {
      label: "Resolved",
      value: conversations.filter((c) => c.status === "resolved").length,
    },
    {
      label: "Messages",
      value: conversations.reduce((sum, c) => sum + c.messages.length, 0),
    },
  ];

  const byInbox = inboxes.map((inbox) => ({
    inbox,
    count: open.filter((c) => c.inboxId === inbox.id).length,
  }));
  const maxInbox = Math.max(1, ...byInbox.map((r) => r.count));

  return (
    <div className="scroll-slim min-h-0 flex-1 overflow-y-auto bg-background p-4 lg:p-6">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-sm bg-primary text-primary-foreground">
            <ChartColumn className="h-4.5 w-4.5" />
          </span>
          <div>
            <h1 className="text-xl font-semibold tracking-tight">Reports</h1>
            <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-faint">
              PaperLayer Inc · demo data
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-3">
          {stats.map((stat) => (
            <section
              key={stat.label}
              className="rounded-lg border border-border bg-card p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
            >
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-mute">
                {stat.label}
              </p>
              <p className="mt-1 text-2xl font-semibold tracking-tight">{stat.value}</p>
            </section>
          ))}
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <section className="rounded-lg border border-border bg-card p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
            <h2 className="text-base font-semibold tracking-tight">
              Open conversations by inbox
            </h2>
            <ul className="mt-4 space-y-3">
              {byInbox.map(({ inbox, count }) => (
                <li key={inbox.id} className="flex items-center gap-3">
                  <span className="w-44 shrink-0 truncate text-sm text-body">
                    {inbox.name}
                  </span>
                  <span className="h-2 flex-1 overflow-hidden rounded-full bg-secondary">
                    <span
                      className="block h-full rounded-full bg-foreground"
                      style={{ width: `${Math.round((count / maxInbox) * 100)}%` }}
                    />
                  </span>
                  <span className="w-6 shrink-0 text-right font-mono text-xs text-mute">
                    {count}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-lg border border-border bg-card p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
            <h2 className="text-base font-semibold tracking-tight">
              Open conversations by priority
            </h2>
            <ul className="mt-4 space-y-3">
              {PRIORITIES.map((p) => {
                const count = open.filter((c) => c.priority === p.id).length;
                return (
                  <li key={p.id} className="flex items-center gap-3">
                    <span className="w-24 shrink-0 text-sm text-body">{p.label}</span>
                    <span className="h-2 flex-1 overflow-hidden rounded-full bg-secondary">
                      <span
                        className="block h-full rounded-full bg-foreground"
                        style={{
                          width: `${Math.max(0, Math.min(100, count * 25))}%`,
                        }}
                      />
                    </span>
                    <span className="w-6 shrink-0 text-right font-mono text-xs text-mute">
                      {count}
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="mt-5 text-sm leading-relaxed text-mute">
              Live reports (response times, CSAT, agent workload) arrive with the
              database phase — these figures are computed from the demo dataset.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
