import { Bot, Sparkles } from "lucide-react";
import { container, Eyebrow, Halftone, NumItem } from "./shared";

export function Copilot() {
  return (
    <section id="copilot" className="relative overflow-hidden py-24">
      <Halftone className="bottom-[-80px] right-[6%] h-64 w-64" />
      <div className={`${container} relative grid items-center gap-12 lg:grid-cols-2`}>
        <div>
          <Eyebrow icon={<Bot className="h-3 w-3" />}>Copilot · Optional AI</Eyebrow>
          <h2 className="mt-5 text-4xl font-semibold tracking-[-0.03em]">
            An assistant for every reply
          </h2>
          <p className="mt-4 leading-relaxed text-body">
            Automate routine conversations, draft replies with AI-powered
            suggestions, and deliver support in any language — while agents
            keep final say on every send.
          </p>
          <div className="mt-9 space-y-6">
            <NumItem
              n="01"
              title="Learns from your sources"
              text="Point Copilot at your help articles, website and past conversations. It drafts from what already exists — nothing invented."
            />
            <NumItem
              n="02"
              title="Responds in context"
              text="Suggested replies arrive with the full thread, customer history and order details in view."
            />
            <NumItem
              n="03"
              title="Remembers customer details"
              text="Names, plans and past issues stay attached to the contact, so nobody repeats themselves."
            />
            <NumItem
              n="04"
              title="Suggests FAQs to fill gaps"
              text="When Copilot can't answer, it proposes the missing help article instead of guessing."
            />
          </div>
        </div>

        <div className="relative">
          <div className="rounded-lg border border-border bg-card p-6 shadow-[0_2px_4px_rgba(0,0,0,0.04),0_16px_40px_-20px_rgba(0,0,0,0.18)]">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-faint">
                How Copilot works
              </span>
              <span className="rounded-full bg-secondary px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-body">
                Draft ready
              </span>
            </div>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {["Help articles", "Website", "Past conversations"].map((s) => (
                <span
                  key={s}
                  className="rounded-sm border border-border bg-background px-2.5 py-1.5 text-xs font-medium text-body"
                >
                  {s}
                </span>
              ))}
            </div>
            <div className="mx-auto my-4 h-8 w-px bg-border" />
            <div className="mx-auto max-w-xs rounded-lg bg-primary p-4 text-center text-primary-foreground">
              <p className="flex items-center justify-center gap-2 font-semibold tracking-tight">
                <Sparkles className="h-4 w-4" /> Copilot
              </p>
              <p className="mt-1 text-xs text-primary-foreground/70">
                reads context · drafts a reply · cites its source
              </p>
            </div>
            <div className="mx-auto my-4 h-8 w-px bg-border" />
            <div className="rounded-lg border border-border bg-background p-4">
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-faint">
                Suggested reply
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-body">
                “Your order #2841 was delayed by the carrier — it now arrives
                Thursday. Sorry for the wait, and thanks for checking with us.”
              </p>
              <div className="mt-3 flex gap-2">
                <span className="rounded-sm bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground">
                  Insert draft
                </span>
                <span className="rounded-sm border border-input bg-card px-3 py-1.5 text-xs font-medium text-foreground">
                  Dismiss
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
