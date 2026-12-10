import { Zap } from "lucide-react";
import { container, Eyebrow, Shot, shot } from "./shared";

export function Productivity() {
  return (
    <section className="bg-primary py-20 text-primary-foreground">
      <div className={container}>
        <div className="grid items-end gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow icon={<Zap className="h-3 w-3" />} dark>
              Copilot
            </Eyebrow>
            <h2 className="mt-5 max-w-md text-4xl font-semibold leading-[1.1] tracking-[-0.03em]">
              Fewer tickets, not just faster replies
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-primary-foreground/70">
              Copilot resolves the routine questions end-to-end and hands the
              rest to your team — so the queue your agents actually work
              gets shorter every week.
            </p>
          </div>
          <div className="rounded-lg border border-white/15 bg-white/5 p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-primary-foreground/60">
                Weekly handled by Copilot
              </span>
              <span className="font-mono text-[10px] text-primary-foreground/60">▲ 38%</span>
            </div>
            <div className="mt-4 space-y-3">
              {[
                ["Order status", "82%"],
                ["Password resets", "64%"],
                ["Plan questions", "45%"],
              ].map(([label, w]) => (
                <div key={label} className="flex items-center gap-3">
                  <span className="w-32 shrink-0 text-xs text-primary-foreground/80">
                    {label}
                  </span>
                  <span className="h-2 flex-1 overflow-hidden rounded-full bg-white/15">
                    <span className="block h-full rounded-full bg-white" style={{ width: w }} />
                  </span>
                  <span className="w-10 shrink-0 text-right font-mono text-[10px] text-primary-foreground/60">
                    {w}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <Shot
          src={shot("inbox-mentions")}
          alt="Chatura inbox filtered to mentions"
          url="your-instance/inbox?view=mentions"
          className="mt-12 border-white/20"
        />

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="font-semibold tracking-tight">Know what customers keep asking</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-primary-foreground/70">
              Mentions and labels surface the same question across channels,
              so answers get written once and reused everywhere.
            </p>
          </div>
          <div>
            <h3 className="font-semibold tracking-tight">Start every reply with a draft</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-primary-foreground/70">
              Canned responses and Copilot drafts land in the composer ready
              to edit — agents review and send in one keystroke.
            </p>
          </div>
          <div>
            <h3 className="font-semibold tracking-tight">Set a process, Chatura follows it</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-primary-foreground/70">
              Macros bundle a reply, a label and an assignment. One click,
              every time, the same way.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
