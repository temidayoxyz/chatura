import type {
  Agent,
  CannedResponse,
  Contact,
  Conversation,
  Inbox,
  Label,
  Macro,
  Team,
} from "./types";

/**
 * Demo seed data (Phase 1 UI). Entities mirror the planned Postgres tables —
 * accounts, users, teams, inboxes, contacts, conversations, messages, labels,
 * canned responses — so swapping this module for Drizzle queries later does
 * not change any component.
 */

export const currentUser: Agent = {
  id: "agent-mathew",
  name: "Mathew M",
  email: "mathew@paperlayer.com",
};

export const agents: Agent[] = [
  currentUser,
  { id: "agent-michael", name: "Michael Scott", email: "michael@paperlayer.com" },
  { id: "agent-matt", name: "Matt Hudson", email: "matt@paperlayer.com" },
  { id: "agent-dan", name: "Dan Gore", email: "dan@paperlayer.com" },
  { id: "agent-ben", name: "Ben Nugent", email: "ben@paperlayer.com" },
];

export const teams: Team[] = [
  { id: "team-sales", name: "sales team", emoji: "💰" },
  { id: "team-ops", name: "ops team", emoji: "🧳" },
  { id: "team-engineering", name: "engineering team", emoji: "🚀" },
  { id: "team-support", name: "support team", emoji: "🚚" },
];

export const inboxes: Inbox[] = [
  { id: "inbox-website", name: "PaperLayer Website", channel: "website" },
  { id: "inbox-whatsapp", name: "PaperLayer Whatsapp", channel: "whatsapp" },
  { id: "inbox-email", name: "PaperLayer Email", channel: "email" },
  { id: "inbox-facebook", name: "PaperLayer Facebook", channel: "facebook" },
  { id: "inbox-line", name: "PaperLayer Line", channel: "line" },
  { id: "inbox-api", name: "PaperLayer API", channel: "api" },
  { id: "inbox-telegram", name: "PaperLayer Telegram", channel: "telegram" },
];

export const labels: Label[] = [
  { id: "billing", name: "billing", color: "#16a34a" },
  { id: "delivery", name: "delivery", color: "#2dd4bf" },
  { id: "lead", name: "lead", color: "#ec4899" },
  { id: "software", name: "software", color: "#8b5cf6" },
  { id: "ops-handover", name: "ops-handover", color: "#dc2626" },
  { id: "device-setup", name: "device-setup", color: "#9f1239" },
];

export const contacts: Contact[] = [
  {
    id: "contact-willy",
    name: "Willy Castelot",
    firstName: "Willy",
    lastName: "Castelot",
    email: "wcasteloth@rdtech.com",
    phone: "+1650303777",
    phonePrefix: "+1",
    city: "San Francisco",
    country: "United States 🇺🇸",
    company: "Raindeer Tech",
    title: "Founder, CEO - Raindeer Tech",
    bio: "",
    socials: { facebook: "@wcastelot", x: "@wcastelot", linkedin: "wcastelot", github: "wcastelot" },
  },
  {
    id: "contact-elisabeth",
    name: "Elisabeth Derington",
    firstName: "Elisabeth",
    lastName: "Derington",
    email: "elisabeth@example.com",
    phone: "+14155550124",
    phonePrefix: "+1",
    city: "San Francisco",
    country: "United States 🇺🇸",
    company: "StripesInc",
    title: "",
    bio: "",
    socials: {},
  },
  {
    id: "contact-merrile",
    name: "Merrile Petruk",
    firstName: "Merrile",
    lastName: "Petruk",
    email: "merrile@example.com",
    phone: "+14155559021",
    phonePrefix: "+1",
    city: "San Francisco",
    country: "United States 🇺🇸",
    company: "StripesInc",
    title: "",
    bio: "",
    socials: {},
  },
  {
    id: "contact-candice",
    name: "Candice Matherson",
    firstName: "Candice",
    lastName: "Matherson",
    email: "candice@example.com",
    phone: "+14155551234",
    phonePrefix: "+1",
    city: "Nassau",
    country: "Bahamas 🇧🇸",
    company: "StripesInc",
    title: "",
    bio: "",
    socials: { instagram: "@candice.m" },
  },
  {
    id: "contact-ophelia",
    name: "Ophelia Folkard",
    firstName: "Ophelia",
    lastName: "Folkard",
    email: "ophelia@example.com",
    phone: "+14155552345",
    phonePrefix: "+1",
    city: "Tokyo",
    country: "Japan 🇯🇵",
    company: "StripesInc",
    title: "",
    bio: "",
    socials: {},
  },
  {
    id: "contact-olia",
    name: "Olia Olenchenko",
    firstName: "Olia",
    lastName: "Olenchenko",
    email: "olia@example.com",
    phone: "+14155553456",
    phonePrefix: "+1",
    city: "Sydney",
    country: "Australia 🇦🇺",
    company: "StripesInc",
    title: "",
    bio: "",
    socials: {},
  },
  {
    id: "contact-klaus",
    name: "Klaus Crawley",
    firstName: "Klaus",
    lastName: "Crawley",
    email: "kcrawley6@driftburner.inc",
    phone: "+14155552398",
    phonePrefix: "+1",
    city: "San Francisco",
    country: "United States 🇺🇸",
    company: "Drift Burner",
    title: "Founder, Drift Burner",
    bio: "",
    socials: { facebook: "@klaus", x: "@klaus", linkedin: "klaus" },
  },
  {
    id: "contact-coreen",
    name: "Coreen Mewett",
    firstName: "Coreen",
    lastName: "Mewett",
    email: "coreen@example.com",
    phone: "+14155554567",
    phonePrefix: "+1",
    city: "Rio de Janeiro",
    country: "Brazil 🇧🇷",
    company: "StripesInc",
    title: "",
    bio: "",
    socials: { facebook: "@coreen" },
  },
  {
    id: "contact-isabella",
    name: "Isabella Davis",
    firstName: "Isabella",
    lastName: "Davis",
    email: "contact@stripes.inc",
    phone: "+14155558901",
    phonePrefix: "+1",
    city: "San Francisco",
    country: "United States 🇺🇸",
    company: "StripesInc",
    title: "",
    bio: "",
    socials: {},
  },
  {
    id: "contact-sophia",
    name: "Sophia Carter",
    firstName: "Sophia",
    lastName: "Carter",
    email: "contact@stripes.inc",
    phone: "+14155551234",
    phonePrefix: "+1",
    city: "Nassau",
    country: "Bahamas 🇧🇸",
    company: "StripesInc",
    title: "",
    bio: "",
    socials: {},
  },
  {
    id: "contact-emma",
    name: "Emma Johnson",
    firstName: "Emma",
    lastName: "Johnson",
    email: "contact@stripes.inc",
    phone: "+14155552345",
    phonePrefix: "+1",
    city: "Tokyo",
    country: "Japan 🇯🇵",
    company: "StripesInc",
    title: "",
    bio: "",
    socials: {},
  },
  {
    id: "contact-jackson",
    name: "Jackson Reed",
    firstName: "Jackson",
    lastName: "Reed",
    email: "contact@stripes.inc",
    phone: "+14155553456",
    phonePrefix: "+1",
    city: "Sydney",
    country: "Australia 🇦🇺",
    company: "StripesInc",
    title: "",
    bio: "",
    socials: {},
  },
];

let msgSeq = 0;
function m(
  kind: Conversation["messages"][number]["kind"],
  body: string,
  createdAt: string,
  author?: string,
) {
  msgSeq += 1;
  return { id: `msg-${msgSeq}`, kind, body, createdAt, author };
}

export const conversations: Conversation[] = [
  {
    id: "conv-willy",
    inboxId: "inbox-website",
    contactId: "contact-willy",
    status: "open",
    priority: "medium",
    assigneeId: "agent-michael",
    teamId: "team-engineering",
    labelIds: ["ops-handover", "software"],
    unread: 0,
    updatedAt: "1h • 1h",
    messages: [
      m("customer", "Hi — I can't sign in, it says my account is locked. Can someone take a look?", "Sep 7, 6:31 PM"),
      m("system", "Assigned to 🚀 engineering team by Michael Scott", "Sep 7, 6:38 PM"),
      m(
        "agent",
        "Hey Willy,\n\nThank you for contacting us. I see that your account was locked due to failed payments, but there has been a successful transaction following the failed ones.\n\nI will unblock your account now and raise a concern with my team. We apologize for any inconvenience this may have caused. Please let me know if you need any further assistance.",
        "Sep 7, 6:48 PM",
        "Michael Scott",
      ),
      m(
        "note",
        "@Matt Hudson This is the fifth customer today with billing issues. Can you please check this on priority?\n\n@Dan Gore Please unblock the account.",
        "Sep 7, 6:49 PM",
        "Michael Scott",
      ),
    ],
  },
  {
    id: "conv-elisabeth",
    inboxId: "inbox-whatsapp",
    contactId: "contact-elisabeth",
    status: "open",
    priority: "high",
    assigneeId: null,
    teamId: null,
    labelIds: ["billing", "delivery", "ops-handover"],
    unread: 1,
    updatedAt: "1h • 1h",
    messages: [
      m("customer", "Hey I didn't get the product delivered yet. It has been two weeks since I ordered.", "12:05 PM"),
    ],
  },
  {
    id: "conv-merrile",
    inboxId: "inbox-email",
    contactId: "contact-merrile",
    status: "open",
    priority: "urgent",
    assigneeId: null,
    teamId: null,
    labelIds: ["billing", "lead"],
    unread: 0,
    updatedAt: "1h • 1h",
    messages: [
      m("customer", "I'm sorry to hear that. Can you please share the invoice for last month? Ours is missing.", "11:42 AM"),
    ],
  },
  {
    id: "conv-candice",
    inboxId: "inbox-email",
    contactId: "contact-candice",
    status: "open",
    priority: "medium",
    assigneeId: "agent-mathew",
    teamId: "team-sales",
    labelIds: ["billing", "lead"],
    unread: 0,
    updatedAt: "1h • 1h",
    messages: [
      m("agent", "How may I help you?", "11:20 AM", "Mathew M"),
      m("customer", "I'd like a quote for 25 seats for our support team.", "11:26 AM"),
    ],
  },
  {
    id: "conv-ophelia",
    inboxId: "inbox-website",
    contactId: "contact-ophelia",
    status: "open",
    priority: "high",
    assigneeId: null,
    teamId: null,
    labelIds: ["billing", "lead", "software"],
    unread: 1,
    updatedAt: "1h • 1h",
    messages: [
      m("customer", "Hey, my card is not working on your website. It keeps declining.", "10:58 AM"),
    ],
  },
  {
    id: "conv-olia",
    inboxId: "inbox-website",
    contactId: "contact-olia",
    status: "open",
    priority: "low",
    assigneeId: null,
    teamId: null,
    labelIds: [],
    unread: 0,
    updatedAt: "1h • 1h",
    messages: [
      m("customer", "Billing section is not working, it throws an error when I click save.", "10:31 AM"),
    ],
  },
  {
    id: "conv-klaus",
    inboxId: "inbox-website",
    contactId: "contact-klaus",
    status: "open",
    priority: "high",
    assigneeId: "agent-mathew",
    teamId: "team-support",
    labelIds: ["device-setup"],
    unread: 0,
    updatedAt: "3mo • 25m",
    messages: [
      m("customer", "Hi, I need some help setting up my new device.", "Jan 15, 12:32 PM"),
      m(
        "agent",
        "No problem! Can you please tell me the make and model of your device and what specifically you need help with?",
        "Jan 15, 12:32 PM",
        "Mathew M",
      ),
      m("system", "Mathew M self-assigned this conversation", "Jan 15, 12:33 PM"),
      m("system", "Mathew M set the priority to high", "Jan 15, 12:33 PM"),
      m("system", "Mathew M added device-setup", "Jan 15, 12:33 PM"),
      m("note", "@Ben Nugent Can we use Captain here to automate these queries?", "Jan 16, 2:16 PM", "Mathew M"),
    ],
  },
  {
    id: "conv-coreen",
    inboxId: "inbox-facebook",
    contactId: "contact-coreen",
    status: "open",
    priority: "medium",
    assigneeId: null,
    teamId: null,
    labelIds: [],
    unread: 0,
    updatedAt: "3mo • 3mo",
    messages: [m("customer", "I'm sorry to hear that. Please change my delivery address.", "Jan 14, 9:04 AM")],
  },
];

export const cannedResponses: CannedResponse[] = [
  {
    id: "canned-greeting",
    title: "Greeting",
    body: "Hello! Thanks for reaching out — how can I help you today?",
  },
  {
    id: "canned-delay",
    title: "Apology for delay",
    body: "I'm sorry for the delay in getting back to you. Let me look into this right away.",
  },
  {
    id: "canned-resolved",
    title: "Resolved steps",
    body: "I've taken care of that on my end. Please refresh the page and let me know if everything works now.",
  },
  {
    id: "canned-ask-info",
    title: "Ask for details",
    body: "Could you please share a few more details (and a screenshot if possible) so I can help faster?",
  },
];

export const macros: Macro[] = [
  { id: "macro-resolve", title: "Resolve + ask for confirmation", description: "Sends the resolved-steps reply and resolves" },
  { id: "macro-billing", title: "Escalate to ops-handover", description: "Adds billing + ops-handover labels" },
  { id: "macro-engineering", title: "Assign to engineering", description: "Assigns the engineering team" },
];

export function contactById(id: string) {
  return contacts.find((c) => c.id === id) ?? contacts[0];
}
export function inboxById(id: string) {
  return inboxes.find((i) => i.id === id) ?? inboxes[0];
}
export function agentById(id: string | null) {
  return agents.find((a) => a.id === id) ?? null;
}
export function labelById(id: string) {
  return labels.find((l) => l.id === id);
}
export function teamById(id: string | null) {
  return teams.find((t) => t.id === id) ?? null;
}

/** True when an agent has publicly replied in this conversation. */
export function hasAgentReply(conv: Conversation) {
  return conv.messages.some((m) => m.kind === "agent");
}

/** True when a private note in this conversation @mentions someone. */
export function hasMention(conv: Conversation) {
  return conv.messages.some((m) => m.kind === "note" && m.body.includes("@"));
}

/** Open conversations nobody has replied to yet. */
export function isUnattended(conv: Conversation) {
  return conv.status === "open" && !hasAgentReply(conv);
}
