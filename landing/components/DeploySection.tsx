import { Check, Rocket } from "lucide-react";
import { container, Eyebrow, Halftone, Shot, shot } from "./shared";

export function DeploySection() {
  return (
    <section id="deploy" className="relative overflow-hidden py-24">
      <Halftone className="right-[-50px] top-[8%] h-64 w-64" />
      <div className={`${container} relative grid items-center gap-12 lg:grid-cols-2`}>
        <div>
          <Eyebrow icon={<Rocket className="h-3 w-3" />}>Deploy anywhere · Free</Eyebrow>
          <h2 className="mt-5 text-4xl font-semibold tracking-[-0.03em]">
            No server to babysit. Pick a free host, deploy, done.
          </h2>
          <p className="mt-4 leading-relaxed text-body">
            Chatura is built serverless-first: no long-running processes, no
            self-hosted database to patch. The same codebase runs on any
            free tier below — you only ever pay a provider when you
            outgrow free quotas, and switching is an env-var change.
          </p>
          <div className="mt-7 space-y-2.5">
            {[
              ["Vercel", "Hobby · 1M invocations/mo"],
              ["Netlify", "Free · shared credits"],
              ["Cloudflare", "Workers + Pages · 100k req/day"],
            ].map(([name, limits]) => (
              <div
                key={name}
                className="flex items-center gap-3 rounded-sm border border-border bg-card px-3.5 py-2.5"
              >
                <Check className="h-4 w-4 shrink-0 text-foreground" />
                <span className="font-semibold tracking-tight">{name}</span>
                <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.08em] text-faint">
                  {limits}
                </span>
              </div>
            ))}
          </div>
          <ol className="mt-7 space-y-2.5 text-sm text-body">
            <li className="flex gap-2.5">
              <span className="font-mono text-xs text-faint">01</span>
              Add a Postgres connection string — any managed host works.
            </li>
            <li className="flex gap-2.5">
              <span className="font-mono text-xs text-faint">02</span>
              Choose any S3-compatible bucket for attachments.
            </li>
            <li className="flex gap-2.5">
              <span className="font-mono text-xs text-faint">03</span>
              Paste Resend and channel tokens in the UI — encrypted, no redeploy.
            </li>
          </ol>
        </div>
        <Shot
          src={shot("reports")}
          alt="Chatura reports dashboard with open conversation breakdowns"
          url="your-instance/reports"
        />
      </div>
    </section>
  );
}
