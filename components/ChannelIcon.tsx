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

const MAP: Record<ChannelType, { Icon: typeof Globe; className: string }> = {
  website: { Icon: Globe, className: "text-slate-500 dark:text-slate-400" },
  whatsapp: { Icon: MessageCircle, className: "text-emerald-600 dark:text-emerald-400" },
  email: { Icon: Mail, className: "text-slate-500 dark:text-slate-400" },
  facebook: { Icon: AtSign, className: "text-blue-600 dark:text-blue-400" },
  instagram: { Icon: Camera, className: "text-pink-600 dark:text-pink-400" },
  telegram: { Icon: Send, className: "text-sky-600 dark:text-sky-400" },
  line: { Icon: MessageSquare, className: "text-green-600 dark:text-green-400" },
  sms: { Icon: Smartphone, className: "text-violet-600 dark:text-violet-400" },
  api: { Icon: Webhook, className: "text-slate-500 dark:text-slate-400" },
  mobile: { Icon: Smartphone, className: "text-slate-500 dark:text-slate-400" },
};

export function ChannelIcon({
  channel,
  className,
}: {
  channel: ChannelType;
  className?: string;
}) {
  const { Icon, className: color } = MAP[channel];
  return <Icon className={cn("h-3.5 w-3.5 shrink-0", color, className)} aria-hidden />;
}
