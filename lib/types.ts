export type ChannelType =
  | "website"
  | "whatsapp"
  | "email"
  | "facebook"
  | "instagram"
  | "telegram"
  | "line"
  | "sms"
  | "api"
  | "mobile";

export type ConversationStatus = "open" | "resolved";
export type Priority = "low" | "medium" | "high" | "urgent";
export type MessageKind = "customer" | "agent" | "note" | "system";

export interface Agent {
  id: string;
  name: string;
  email: string;
}

export interface Team {
  id: string;
  name: string;
  emoji: string;
}

export interface Inbox {
  id: string;
  name: string;
  channel: ChannelType;
}

export interface Label {
  id: string;
  name: string;
  color: string;
}

export type SocialKey = "linkedin" | "facebook" | "instagram" | "x" | "github";

export interface Contact {
  id: string;
  name: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  phonePrefix: string;
  city: string;
  country: string;
  company: string;
  title: string;
  bio: string;
  socials: Partial<Record<SocialKey, string>>;
}

export interface Message {
  id: string;
  kind: MessageKind;
  author?: string;
  body: string;
  createdAt: string;
}

export interface Conversation {
  id: string;
  inboxId: string;
  contactId: string;
  status: ConversationStatus;
  priority: Priority;
  assigneeId: string | null;
  teamId: string | null;
  labelIds: string[];
  unread: number;
  updatedAt: string;
  messages: Message[];
}

export interface CannedResponse {
  id: string;
  title: string;
  body: string;
}

export interface Macro {
  id: string;
  title: string;
  description: string;
}

export type ConversationTab =
  | "mine"
  | "unassigned"
  | "all"
  | "mentions"
  | "unattended";

/** Sidebar-driven filters for the conversation list (URL search params). */
export interface ConversationFilter {
  tab?: ConversationTab;
  inboxId?: string;
  teamId?: string;
  labelId?: string;
  folder?: "priority" | "leads";
}
