import { Languages, ListChecks, Zap } from "lucide-react";
import { container } from "./shared";

export function Automation() {
  return (
    <section className="border-y border-border bg-card py-16">
      <div className={container}>
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-faint">
              <ListChecks className="h-3.5 w-3.5" /> Macros
            </p>
            <div className="mt-4 space-y-2">
              {[
                ["Resolve + confirm", "Run"],
                ["Escalate to ops", "Run"],
                ["Assign engineering", "Run"],
              ].map(([name, action]) => (
                <div
                  key={name}
                  className="flex items-center gap-2 rounded-sm border border-border bg-background px-3 py-2 text-sm"
                >
                  <span className="flex-1 font-medium tracking-tight">{name}</span>
                  <span className="rounded-sm bg-primary px-2 py-1 text-[11px] font-medium text-primary-foreground">
                    {action}
                  </span>
                </div>
              ))}
            </div>
            <h3 className="mt-5 font-semibold tracking-tight">Run a playbook in one click</h3>
            <p className="mt-1 text-sm leading-relaxed text-body">
              Bundle a reply, a label and an assignee. Run it on any
              conversation.
            </p>
          </div>

          <div>
            <p className="flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-faint">
              <Zap className="h-3.5 w-3.5" /> Automations
            </p>
            <div className="mt-4 space-y-2">
              {(
                [
                  ["“billing” → ops team", true],
                  ["Unassigned > 1h → alert", true],
                  ["New lead → sales team", false],
                ] as [string, boolean][]
              ).map(([rule, on]) => (
                <div
                  key={rule}
                  className="flex items-center gap-2 rounded-sm border border-border bg-background px-3 py-2 text-sm"
                >
                  <span className="flex-1 font-medium tracking-tight">{rule}</span>
                  <span
                    className={
                      "relative h-5 w-9 shrink-0 rounded-full " +
                      (on ? "bg-primary" : "bg-secondary")
                    }
                  >
                    <span
                      className={
                        "absolute top-0.5 h-4 w-4 rounded-full shadow " +
                        (on ? "right-0.5 bg-card" : "left-0.5 bg-mute")
                      }
                    />
                  </span>
                </div>
              ))}
            </div>
            <h3 className="mt-5 font-semibold tracking-tight">Or let it run on its own</h3>
            <p className="mt-1 text-sm leading-relaxed text-body">
              When a conversation matches your rules, the same macro runs by
              itself — nights and weekends included.
            </p>
          </div>

          <div>
            <p className="flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-faint">
              <Languages className="h-3.5 w-3.5" /> Multilingual
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {["English", "Español", "Português", "Français", "العربية", "हिन्दी", "Deutsch"].map(
                (lang) => (
                  <span
                    key={lang}
                    className="rounded-sm border border-border bg-background px-2.5 py-1.5 text-xs font-medium text-body"
                  >
                    {lang}
                  </span>
                ),
              )}
            </div>
            <h3 className="mt-5 font-semibold tracking-tight">Every language, one inbox</h3>
            <p className="mt-1 text-sm leading-relaxed text-body">
              The widget and help center speak your customer's language;
              your team replies in their own.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
