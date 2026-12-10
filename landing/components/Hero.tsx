import { ArrowRight, MessageCircle, Rocket, Sparkles } from "lucide-react";
import { container, Eyebrow, Halftone, REPO, Shot, shot } from "./shared";

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-20 pt-16 lg:pt-24">
      <Halftone className="right-[-40px] top-[-60px] h-72 w-72 lg:right-[4%] lg:top-[-40px] lg:h-96 lg:w-96" />
      <Halftone className="bottom-[30%] left-[-70px] hidden h-56 w-56 rotate-12 lg:block" />
      <div className={`${container} relative`}>
        <div className="flex flex-col items-center text-center">
          <Eyebrow icon={<Sparkles className="h-3 w-3" />}>
            Free · Open source · Serverless
          </Eyebrow>
          <h1 className="mt-6 max-w-3xl text-5xl font-semibold leading-[1.04] tracking-[-0.04em] lg:text-6xl">
            Every customer conversation, in one calm inbox.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-body">
            Chatura threads website chat, email, WhatsApp, Telegram and more
            into one shared inbox — with contacts, teams, labels and
            automations. Set it up in minutes, shaped around how your team
            works.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={REPO}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Deploy it free <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#channels"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
            >
              See it in action
            </a>
          </div>
        </div>

        <div className="relative mx-auto mt-14 max-w-5xl">
          <Shot
            src={shot("inbox-all")}
            alt="Chatura inbox: conversation list, thread and contact panel"
            url="your-instance/inbox"
          />
          <div className="absolute -right-5 top-8 hidden items-center gap-2.5 rounded-lg border border-border bg-card px-3.5 py-2.5 shadow-lg shadow-black/10 lg:flex">
            <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-primary text-primary-foreground">
              <Rocket className="h-4 w-4" />
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-semibold tracking-tight">Deploy free</span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-mute">
                Any serverless host
              </span>
            </span>
          </div>
          <div className="absolute -left-5 bottom-10 hidden items-center gap-2.5 rounded-lg border border-border bg-card px-3.5 py-2.5 shadow-lg shadow-black/10 lg:flex">
            <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-secondary text-foreground">
              <MessageCircle className="h-4 w-4" />
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-semibold tracking-tight">8+ channels</span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-mute">
                One shared inbox
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
