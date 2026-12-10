import { MessageCircle } from "lucide-react";
import { container, Eyebrow, Halftone, NumItem, Shot, shot } from "./shared";

export function Omnichannel() {
  return (
    <section id="channels" className="relative overflow-hidden py-24">
      <Halftone className="left-[-60px] top-[10%] h-64 w-64" />
      <div className={`${container} relative grid items-center gap-12 lg:grid-cols-2`}>
        <Shot
          src={shot("widget-thread")}
          alt="Chatura website widget open in the bottom-right corner"
          url="your-website.com"
          imgClassName="aspect-[4/5] object-right-bottom"
          className="mx-auto w-full max-w-sm"
        />
        <div>
          <Eyebrow icon={<MessageCircle className="h-3 w-3" />}>Omnichannel</Eyebrow>
          <h2 className="mt-5 text-4xl font-semibold tracking-[-0.03em]">
            Keep every conversation in one place
          </h2>
          <p className="mt-4 leading-relaxed text-body">
            Website, email, social and messaging, all threaded into one
            shared inbox — with the customer's full history attached.
          </p>
          <div className="mt-9 space-y-6">
            <NumItem
              n="01"
              title="Every channel, not just messages"
              text="Customers move between chat, email and WhatsApp without losing the thread — or you losing context."
            />
            <NumItem
              n="02"
              title="Email, threaded like a chat"
              text="Forward support mail into the inbox, and widget chats continue by email when visitors leave."
            />
            <NumItem
              n="03"
              title="A widget that looks like your product"
              text="Launcher and panel dock bottom-right, inherit your brand's tone, and identify visitors with the SDK."
            />
            <NumItem
              n="04"
              title="An open API for everything else"
              text="Custom API channels, signed webhooks and integrations plug new surfaces into the same inbox."
            />
          </div>
        </div>
      </div>
    </section>
  );
}
