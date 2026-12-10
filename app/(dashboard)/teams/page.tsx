import Link from "next/link";
import { ArrowRight, Users } from "lucide-react";
import { Avatar } from "@/components/Avatar";
import { agentById, conversations, teams } from "@/lib/data";

export default function TeamsPage() {
  return (
    <div className="scroll-slim min-h-0 flex-1 overflow-y-auto bg-background p-4 lg:p-6">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-sm bg-primary text-primary-foreground">
            <Users className="h-4.5 w-4.5" />
          </span>
          <div>
            <h1 className="text-xl font-semibold tracking-tight">Teams</h1>
            <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-faint">
              {teams.length} teams · PaperLayer Inc
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {teams.map((team) => {
            const teamConvs = conversations.filter(
              (c) => c.teamId === team.id && c.status === "open",
            );
            const memberIds = Array.from(
              new Set(
                teamConvs
                  .map((c) => c.assigneeId)
                  .filter((id): id is string => Boolean(id)),
              ),
            );
            return (
              <section
                key={team.id}
                className="rounded-lg border border-border bg-card p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-secondary text-sm font-semibold uppercase text-foreground">
                    {team.name.charAt(0)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="truncate text-base font-semibold tracking-tight">
                      {team.name}
                    </h2>
                    <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-faint">
                      {teamConvs.length} open{" "}
                      {teamConvs.length === 1 ? "conversation" : "conversations"}
                    </p>
                  </div>
                </div>

                <p className="mb-2 mt-5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-mute">
                  Handling these now
                </p>
                {memberIds.length === 0 ? (
                  <p className="text-sm text-mute">
                    No conversations assigned to this team yet.
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {memberIds.map((id) => {
                      const agent = agentById(id);
                      if (!agent) return null;
                      return (
                        <li key={id} className="flex items-center gap-2.5 text-sm">
                          <Avatar name={agent.name} size="sm" />
                          <span className="font-medium tracking-tight">{agent.name}</span>
                          <span className="truncate text-mute">{agent.email}</span>
                        </li>
                      );
                    })}
                  </ul>
                )}

                <Link
                  href={`/?team=${team.id}`}
                  className="mt-5 inline-flex items-center gap-1.5 rounded-sm border border-input bg-background px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                >
                  View conversations <ArrowRight className="h-4 w-4" />
                </Link>
              </section>
            );
          })}
        </div>

        <p className="mt-4 text-center text-xs text-faint">
          Demo data — team membership arrives with the database phase.
        </p>
      </div>
    </div>
  );
}
