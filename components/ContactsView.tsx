"use client";

import { useMemo, useState, type FormEvent } from "react";
import {
  ArrowDownWideNarrow,
  Contact,
  Home,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Search,
  Send,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { Avatar } from "./Avatar";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { contacts as seedContacts } from "@/lib/data";
import type { Contact as ContactType, SocialKey } from "@/lib/types";

const SOCIAL_FIELDS: { key: SocialKey; label: string; placeholder: string }[] = [
  { key: "linkedin", label: "Add LinkedIn", placeholder: "LinkedIn username or URL" },
  { key: "facebook", label: "Add Facebook", placeholder: "Facebook username or URL" },
  { key: "instagram", label: "Add Instagram", placeholder: "Instagram username or URL" },
  { key: "x", label: "Add X (Twitter)", placeholder: "X handle or URL" },
  { key: "github", label: "Add GitHub", placeholder: "GitHub username or URL" },
];

const labelClass = "mb-1 block text-[13px] font-medium text-body";

export function ContactsView() {
  const [contacts, setContacts] = useState<ContactType[]>(seedContacts);
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<ContactType | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return contacts;
    return contacts.filter((c) =>
      [c.name, c.email, c.phone, c.company, c.city, c.country]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }, [contacts, query]);

  function updateDraft<K extends keyof ContactType>(key: K, value: ContactType[K]) {
    setEditing((prev) => (prev ? { ...prev, [key]: value } : prev));
  }

  function save(event: FormEvent) {
    event.preventDefault();
    if (!editing) return;
    const saved: ContactType = {
      ...editing,
      name: `${editing.firstName} ${editing.lastName}`.trim(),
    };
    setContacts((list) => list.map((c) => (c.id === saved.id ? saved : c)));
    setEditing(null);
    setNotice(`Contact ${saved.name} updated.`);
  }

  return (
    <div className="scroll-slim min-h-0 flex-1 overflow-y-auto bg-background p-4 lg:p-6">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-sm bg-primary text-primary-foreground">
            <Contact className="h-4.5 w-4.5" />
          </span>
          <h1 className="text-xl font-semibold tracking-tight">Contacts</h1>
          <label className="relative order-3 w-full sm:order-none sm:ml-auto sm:w-64">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="bg-card pl-8"
              placeholder="Search…"
            />
          </label>
          <Button variant="ghost" size="icon" title="Filter (demo)" aria-label="Filter">
            <SlidersHorizontal className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" title="Sort (demo)" aria-label="Sort">
            <ArrowDownWideNarrow className="h-4 w-4" />
          </Button>
          <Button
            onClick={() => setNotice("In this demo, open a conversation from the Inbox.")}
          >
            <Send className="h-4 w-4" /> Send message
          </Button>
        </div>

        <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-faint">
          {visible.length} {visible.length === 1 ? "contact" : "contacts"} · PaperLayer Inc
        </p>

        {notice && (
          <p className="mt-4 rounded-sm border border-border bg-secondary px-3 py-2 text-sm text-foreground">
            {notice}
          </p>
        )}

        <div className="mt-4 divide-y divide-border overflow-hidden rounded-lg border border-border bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          {visible.length === 0 && (
            <p className="px-5 py-12 text-center text-sm text-mute">
              No contacts match “{query}”.
            </p>
          )}
          {visible.map((contact) => (
            <div
              key={contact.id}
              className="flex items-center gap-3 px-5 py-3.5 transition-colors hover:bg-accent"
            >
              <Avatar name={contact.name} size="md" />
              <div className="min-w-0 flex-1">
                <p className="flex flex-wrap items-center gap-x-2 text-sm">
                  <span className="font-semibold tracking-tight">{contact.name}</span>
                  {contact.company && (
                    <span className="inline-flex items-center gap-1 text-xs text-mute">
                      <Home className="h-3.5 w-3.5" /> {contact.company}
                    </span>
                  )}
                </p>
                <p className="mt-0.5 flex flex-wrap items-center gap-x-4 gap-y-0.5 text-[13px] text-body">
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5 text-faint" /> {contact.email}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5 text-faint" /> {contact.phone}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-faint" /> {contact.city},{" "}
                    {contact.country}
                  </span>
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setEditing({ ...contact, socials: { ...contact.socials } })}
              >
                <Pencil className="h-3.5 w-3.5" /> Edit
              </Button>
            </div>
          ))}
        </div>
        <p className="mt-3 text-center text-xs text-faint">
          Demo data — contacts, conversations and edits live in this browser until the
          database phase.
        </p>
      </div>

      {editing && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Edit contact"
          onClick={() => setEditing(null)}
        >
          <form
            onSubmit={save}
            onClick={(e) => e.stopPropagation()}
            className="scroll-slim max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-border bg-card p-6 text-card-foreground shadow-2xl"
          >
            <div className="flex items-start gap-3">
              <Avatar name={editing.name} size="md" />
              <div className="min-w-0 flex-1">
                <p className="font-semibold tracking-tight">
                  {editing.name || "New contact"}{" "}
                  <span className="font-normal text-mute">
                    <Home className="inline h-3.5 w-3.5" /> {editing.company || "—"}
                  </span>
                </p>
                <p className="truncate font-mono text-[11px] text-mute">
                  {editing.email} · {editing.phone} · {editing.city}, {editing.country}
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setEditing(null)}
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <h2 className="mt-5 text-sm font-semibold tracking-tight">
              Change contact details
            </h2>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className={labelClass}>Name</span>
                <Input
                  value={editing.firstName}
                  onChange={(e) => updateDraft("firstName", e.target.value)}
                  placeholder="Enter your name"
                />
              </label>
              <label className="block">
                <span className={labelClass}>Last Name</span>
                <Input
                  value={editing.lastName}
                  onChange={(e) => updateDraft("lastName", e.target.value)}
                  placeholder="Enter your last name"
                />
              </label>
              <label className="block">
                <span className={labelClass}>Email Address</span>
                <Input
                  type="email"
                  value={editing.email}
                  onChange={(e) => updateDraft("email", e.target.value)}
                  placeholder="Enter your email address"
                />
              </label>
              <label className="block">
                <span className={labelClass}>Phone</span>
                <span className="flex gap-2">
                  <Input
                    className="w-20 shrink-0"
                    value={editing.phonePrefix}
                    onChange={(e) => updateDraft("phonePrefix", e.target.value)}
                    aria-label="Country prefix"
                  />
                  <Input
                    value={editing.phone}
                    onChange={(e) => updateDraft("phone", e.target.value)}
                    placeholder="+55 ___-___"
                  />
                </span>
              </label>
              <label className="block">
                <span className={labelClass}>City Name</span>
                <Input
                  value={editing.city}
                  onChange={(e) => updateDraft("city", e.target.value)}
                  placeholder="Enter the city name"
                />
              </label>
              <label className="block">
                <span className={labelClass}>Country</span>
                <Input
                  value={editing.country}
                  onChange={(e) => updateDraft("country", e.target.value)}
                  placeholder="Select country"
                />
              </label>
              <label className="block">
                <span className={labelClass}>Biography</span>
                <Input
                  value={editing.bio}
                  onChange={(e) => updateDraft("bio", e.target.value)}
                  placeholder="Enter biography"
                />
              </label>
              <label className="block">
                <span className={labelClass}>Company</span>
                <Input
                  value={editing.company}
                  onChange={(e) => updateDraft("company", e.target.value)}
                  placeholder="Enter company name"
                />
              </label>
            </div>

            <h2 className="mt-6 text-sm font-semibold tracking-tight">
              Change contact details
            </h2>
            <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-faint">
              Social profiles
            </p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {SOCIAL_FIELDS.map((field) => (
                <label key={field.key} className="block">
                  <span className="sr-only">{field.label}</span>
                  <Input
                    value={editing.socials[field.key] ?? ""}
                    onChange={(e) =>
                      updateDraft("socials", {
                        ...editing.socials,
                        [field.key]: e.target.value,
                      })
                    }
                    placeholder={field.placeholder}
                    aria-label={field.label}
                  />
                </label>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-2">
              <Button type="submit">Update contact</Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => setEditing(null)}
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
