import { BookOpen, Clock } from "lucide-react";
import { container, Eyebrow, NumItem, Shot, shot } from "./shared";

export function HelpCenter() {
  return (
    <section id="help-center" className="relative overflow-hidden border-t border-border py-24">
      <div className={`${container} relative grid items-center gap-12 lg:grid-cols-2`}>
        <div className="order-2 lg:order-1">
          <Eyebrow icon={<BookOpen className="h-3 w-3" />}>Help Center</Eyebrow>
          <h2 className="mt-5 text-4xl font-semibold tracking-[-0.03em]">
            Answers before the first message.
          </h2>
          <p className="mt-4 leading-relaxed text-body">
            Publish help articles, FAQs and guides through the built-in
            portal — customers find answers on their own, and your team
            focuses on the conversations that need a human.
          </p>
          <div className="mt-9 space-y-6">
            <NumItem
              n="01"
              title="Every category, in every language"
              text="Organize articles once, publish them translated, and let customers browse in their own language."
            />
            <NumItem
              n="02"
              title="Your domain, included"
              text="Serve the help center from your own domain with automatic HTTPS — no separate product to stitch on."
            />
            <NumItem
              n="03"
              title="Search that just works"
              text="Visitors find the right article from the widget before ever starting a conversation."
            />
            <NumItem
              n="04"
              title="A help center for every audience"
              text="Public answers for customers, internal docs for the team — one portal, the right visibility per article."
            />
          </div>
        </div>
        <div className="relative order-1 mx-auto w-full max-w-sm lg:order-2">
          <Shot
            src={shot("widget-home")}
            alt="Chatura widget home with online status and popular articles"
            url="your-website.com"
            imgClassName="aspect-[4/5] object-right-bottom"
          />
          <div className="absolute -top-4 right-3 flex items-center gap-2 rounded-sm border border-border bg-card px-3 py-2 shadow-lg shadow-black/10">
            <Clock className="h-4 w-4 text-foreground" />
            <span className="leading-tight">
              <span className="block font-mono text-[9px] uppercase tracking-[0.08em] text-mute">
                Self-service
              </span>
              <span className="block text-xs font-semibold tracking-tight">Open 24/7</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
