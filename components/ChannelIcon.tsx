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
import type { ChannelType } from "@/lib/types";
import { cn } from "@/lib/utils";

/** All channel glyphs stay in the neutral mute tone (DESIGN.md) — channel identity is carried by the inbox name text, not icon color. */
const MAP: Record<ChannelType, typeof Globe> = {
  website: Globe,
  whatsapp: MessageCircle,
  email: Mail,
  facebook: AtSign,
  instagram: Camera,
  telegram: Send,
  line: MessageSquare,
  sms: Smartphone,
  api: Webhook,
  mobile: Smartphone,
};

export function ChannelIcon({
  channel,
  className,
}: {
  channel: ChannelType;
  className?: string;
}) {
  const Icon = MAP[channel];
  return <Icon className={cn("h-3.5 w-3.5 shrink-0 text-mute", className)} aria-hidden />;
}
