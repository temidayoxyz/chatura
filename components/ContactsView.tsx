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
import { contacts as seedContacts } from "@/lib/data";
import type { Contact as ContactType, SocialKey } from "@/lib/types";
import { cn } from "@/lib/utils";

const SOCIAL_FIELDS: { key: SocialKey; label: string; placeholder: string }[] = [
  { key: "linkedin", label: "Add LinkedIn", placeholder: "LinkedIn username or URL" },
  { key: "facebook", label: "Add Facebook", placeholder: "Facebook username or URL" },
  { key: "instagram", label: "Add Instagram", placeholder: "Instagram username or URL" },
  { key: "x", label: "Add X (Twitter)", placeholder: "X handle or URL" },
  { key: "github", label: "Add GitHub", placeholder: "GitHub username or URL" },
];

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-slate-600 dark:bg-slate-800 dark:focus:ring-blue-950";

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
    <div className="scroll-slim min-h-0 flex-1 overflow-y-auto bg-slate-100 p-4 dark:bg-slate-950 lg:p-6">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="flex items-center gap-2 text-xl font-semibold">
            <Contact className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            Contacts
          </h1>
          <label className="order-3 flex w-full items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-500 sm:order-none sm:ml-auto sm:w-64 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
            <Search className="h-4 w-4 shrink-0" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400 dark:text-slate-100"
              placeholder="Search…"
            />
          </label>
          <button
            type="button"
            className="rounded-lg p-2 text-slate-500 hover:bg-white dark:text-slate-400 dark:hover:bg-slate-800"
            title="Filter (demo)"
          >
            <SlidersHorizontal className="h-4 w-4" />
          </button>
          <button
            type="button"
            className="rounded-lg p-2 text-slate-500 hover:bg-white dark:text-slate-400 dark:hover:bg-slate-800"
            title="Sort (demo)"
          >
            <ArrowDownWideNarrow className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setNotice("In this demo, open a conversation from the Inbox.")}
            className="flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            <Send className="h-4 w-4" /> Send message
          </button>
        </div>

        {notice && (
          <p className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200">
            {notice}
          </p>
        )}

        <div className="mt-5 overflow-hidden rounded-2xl bg-white shadow-sm dark:bg-slate-900">
          {visible.length === 0 && (
            <p className="px-5 py-12 text-center text-sm text-slate-400">
              No contacts match “{query}”.
            </p>
          )}
          {visible.map((contact) => (
            <div
              key={contact.id}
              className="flex items-center gap-3 border-b border-slate-100 px-5 py-3.5 last:border-0 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/60"
            >
              <Avatar name={contact.name} size="md" />
              <div className="min-w-0 flex-1">
                <p className="flex flex-wrap items-center gap-x-2 text-sm">
                  <span className="font-semibold">{contact.name}</span>
                  {contact.company && (
                    <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                      <Home className="h-3.5 w-3.5" /> {contact.company}
                    </span>
                  )}
                </p>
                <p className="mt-0.5 flex flex-wrap items-center gap-x-4 gap-y-0.5 text-[13px] text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5" /> {contact.email}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5" /> {contact.phone}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" /> {contact.city}, {contact.country}
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditing({ ...contact, socials: { ...contact.socials } })}
                className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
              >
                <Pencil className="h-3.5 w-3.5" /> Edit
              </button>
            </div>
          ))}
        </div>
        <p className="mt-3 text-center text-xs text-slate-400">
          Demo data — contacts, conversations and edits live in this browser until the
          database phase.
        </p>
      </div>

      {editing && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Edit contact"
          onClick={() => setEditing(null)}
        >
          <form
            onSubmit={save}
            onClick={(e) => e.stopPropagation()}
            className="scroll-slim max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl dark:bg-slate-900"
          >
            <div className="flex items-start gap-3">
              <Avatar name={editing.name} size="md" />
              <div className="min-w-0 flex-1">
                <p className="font-semibold">
                  {editing.name || "New contact"}{" "}
                  <span className="font-normal text-slate-500 dark:text-slate-400">
                    <Home className="inline h-3.5 w-3.5" /> {editing.company || "—"}
                  </span>
                </p>
                <p className="truncate text-sm text-slate-500 dark:text-slate-400">
                  {editing.email} · {editing.phone} · {editing.city}, {editing.country}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <h2 className="mt-5 text-sm font-semibold">Change contact details</h2>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1 block text-sm text-slate-600 dark:text-slate-300">Name</span>
                <input
                  className={inputClass}
                  value={editing.firstName}
                  onChange={(e) => updateDraft("firstName", e.target.value)}
                  placeholder="Enter your name"
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-sm text-slate-600 dark:text-slate-300">Last Name</span>
                <input
                  className={inputClass}
                  value={editing.lastName}
                  onChange={(e) => updateDraft("lastName", e.target.value)}
                  placeholder="Enter your last name"
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-sm text-slate-600 dark:text-slate-300">Email Address</span>
                <input
                  type="email"
                  className={inputClass}
                  value={editing.email}
                  onChange={(e) => updateDraft("email", e.target.value)}
                  placeholder="Enter your email address"
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-sm text-slate-600 dark:text-slate-300">Phone</span>
                <span className="flex gap-2">
                  <input
                    className={cn(inputClass, "w-20 shrink-0")}
                    value={editing.phonePrefix}
                    onChange={(e) => updateDraft("phonePrefix", e.target.value)}
                    aria-label="Country prefix"
                  />
                  <input
                    className={inputClass}
                    value={editing.phone}
                    onChange={(e) => updateDraft("phone", e.target.value)}
                    placeholder="+55 ___-___"
                  />
                </span>
              </label>
              <label className="block">
                <span className="mb-1 block text-sm text-slate-600 dark:text-slate-300">City Name</span>
                <input
                  className={inputClass}
                  value={editing.city}
                  onChange={(e) => updateDraft("city", e.target.value)}
                  placeholder="Enter the city name"
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-sm text-slate-600 dark:text-slate-300">Country</span>
                <input
                  className={inputClass}
                  value={editing.country}
                  onChange={(e) => updateDraft("country", e.target.value)}
                  placeholder="Select country"
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-sm text-slate-600 dark:text-slate-300">Biography</span>
                <input
                  className={inputClass}
                  value={editing.bio}
                  onChange={(e) => updateDraft("bio", e.target.value)}
                  placeholder="Enter biography"
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-sm text-slate-600 dark:text-slate-300">Company</span>
                <input
                  className={inputClass}
                  value={editing.company}
                  onChange={(e) => updateDraft("company", e.target.value)}
                  placeholder="Enter company name"
                />
              </label>
            </div>

            <h2 className="mt-6 text-sm font-semibold">Change contact details</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {SOCIAL_FIELDS.map((field) => (
                <label key={field.key} className="block">
                  <span className="sr-only">{field.label}</span>
                  <input
                    className={inputClass}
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

            <div className="mt-6 flex justify-start">
              <button
                type="submit"
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                Update contact
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
