import {
  AtSign,
  Camera,
  Globe,
  Mail,
  MessageCircle,
  MessageSquare,
  Send,
  Smartphone,
  Webhook,
} from "lucide-react";
import { container } from "./shared";

const CHANNELS = [
  { icon: Globe, label: "Website" },
  { icon: Mail, label: "Email" },
  { icon: MessageCircle, label: "WhatsApp" },
  { icon: Send, label: "Telegram" },
  { icon: AtSign, label: "Facebook" },
  { icon: Camera, label: "Instagram" },
  { icon: MessageSquare, label: "LINE" },
  { icon: Smartphone, label: "SMS" },
  { icon: Webhook, label: "API" },
];

export function ChannelStrip() {
  return (
    <section className="border-y border-border bg-card py-10">
      <div className={container}>
        <p className="text-center font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-faint">
          One inbox for every channel
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          {CHANNELS.map((c) => (
            <span
              key={c.label}
              className="flex items-center gap-2 text-sm font-medium text-body transition-colors hover:text-foreground"
            >
              <c.icon className="h-4.5 w-4.5 text-mute" />
              {c.label}
            </span>
          ))}
        </div>
        <p className="mx-auto mt-6 max-w-xl text-center text-sm text-mute">
          Channel adapters roll out incrementally — website, email, Telegram
          and WhatsApp first, then the rest on the same inbox.
        </p>
      </div>
    </section>
  );
}
