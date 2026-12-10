import { ArrowRight, ArrowUpRight, Lock, MessageCircle } from "lucide-react";
import { container, Eyebrow, REPO } from "./shared";

export function CtaBand() {
  return (
    <section className="bg-primary py-20 text-center text-primary-foreground">
      <div className={`${container} flex flex-col items-center`}>
        <Eyebrow icon={<MessageCircle className="h-3 w-3" />} dark>
          Free · Open source
        </Eyebrow>
        <h2 className="mt-5 max-w-2xl text-4xl font-semibold tracking-[-0.03em] lg:text-5xl">
          Put every conversation in one place.
        </h2>
        <p className="mt-4 max-w-xl leading-relaxed text-primary-foreground/70">
          Fork it, deploy it on a free tier, and give your team — and your
          customers — one calm inbox.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={REPO}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary-foreground px-5 py-2.5 text-sm font-medium text-primary transition-opacity hover:opacity-90"
          >
            Get the code on GitHub <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href="#deploy"
            className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-white/10"
          >
            See deployment options <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className={`${container} grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]`}>
        <div>
          <a href="#top" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-primary text-primary-foreground">
              <MessageCircle className="h-4 w-4" />
            </span>
            <span className="text-lg font-semibold tracking-tight">chatura</span>
          </a>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-mute">
            A free, open-source customer engagement suite — every conversation,
            in one calm inbox.
          </p>
          <p className="mt-3 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-faint">
            <Lock className="h-3 w-3" /> Your data stays on your infrastructure
          </p>
        </div>
        <nav>
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-faint">
            Product
          </p>
          <ul className="mt-3 space-y-2 text-sm text-body">
            <li><a href="#channels" className="transition-colors hover:text-foreground">Omnichannel inbox</a></li>
            <li><a href="#copilot" className="transition-colors hover:text-foreground">Copilot</a></li>
            <li><a href="#help-center" className="transition-colors hover:text-foreground">Help Center</a></li>
            <li><a href="#deploy" className="transition-colors hover:text-foreground">Deploy free</a></li>
          </ul>
        </nav>
        <nav>
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-faint">
            Resources
          </p>
          <ul className="mt-3 space-y-2 text-sm text-body">
            <li>
              <a href={REPO} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 transition-colors hover:text-foreground">
                Source code <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </li>
            <li>
              <a href={`${REPO}/blob/main/DESIGN.md`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 transition-colors hover:text-foreground">
                Design system <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </li>
            <li>
              <a href={`${REPO}/blob/main/README.md`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 transition-colors hover:text-foreground">
                Documentation <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className={`${container} mt-10 flex flex-wrap items-center gap-3 border-t border-border pt-6`}>
        <p className="text-xs text-mute">
          © {new Date().getFullYear()} Chatura contributors. Screenshots show the
          Chatura UI with sample data.
        </p>
        <p className="ml-auto font-mono text-[10px] uppercase tracking-[0.08em] text-faint">
          Free · Open source · Serverless
        </p>
      </div>
    </footer>
  );
}
