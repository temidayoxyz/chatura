"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import {
  AtSign,
  Bell,
  ChartColumn,
  ChevronDown,
  Contact,
  Folder,
  HelpCircle,
  Inbox as InboxIcon,
  MailWarning,
  Menu,
  MessageCircle,
  MessagesSquare,
  Moon,
  Plus,
  Search,
  Settings,
  SquarePen,
  Sun,
  Users,
} from "lucide-react";
import { Avatar } from "./Avatar";
import { ChannelIcon } from "./ChannelIcon";
import { currentUser, inboxes, labels, teams } from "@/lib/data";
import { cn } from "@/lib/utils";

function NavItem({
  href,
  icon,
  label,
  badge,
  active,
}: {
  href: string;
  icon: ReactNode;
  label: string;
  badge?: number;
  active?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-sm transition-colors",
        active
          ? "bg-blue-50 font-medium text-blue-700 dark:bg-blue-950 dark:text-blue-300"
          : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800",
      )}
    >
      <span className="text-slate-500 dark:text-slate-400">{icon}</span>
      <span className="flex-1 truncate">{label}</span>
      {typeof badge === "number" && (
        <span className="rounded-full bg-slate-200 px-1.5 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-700 dark:text-slate-200">
          {badge}
        </span>
      )}
    </Link>
  );
}

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("chatura-theme", next ? "dark" : "light");
    } catch {
      /* storage unavailable */
    }
  }

  return (
    <div className="flex h-full flex-col">
      {/* Workspace switcher */}
      <div className="flex items-center gap-2 px-3 pb-2 pt-3">
        <button
          type="button"
          className="flex min-w-0 flex-1 items-center gap-2 rounded-lg px-1.5 py-1 text-left hover:bg-slate-100 dark:hover:bg-slate-800"
          title="Switch workspace (demo)"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white">
            <MessageCircle className="h-4.5 w-4.5" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[11px] leading-tight text-slate-500 dark:text-slate-400">
              Currently viewing:
            </span>
            <span className="block truncate text-sm font-semibold leading-tight">
              PaperLayer Inc
            </span>
          </span>
          <ChevronDown className="h-4 w-4 shrink-0 text-slate-400" />
        </button>
      </div>

      <div className="flex items-center gap-2 px-3 pb-3">
        <label className="flex flex-1 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
          <Search className="h-4 w-4 shrink-0" />
          <input
            className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400 dark:text-slate-100"
            placeholder="Search…"
          />
        </label>
        <button
          type="button"
          className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
          title="New conversation (demo)"
        >
          <SquarePen className="h-4 w-4" />
        </button>
      </div>

      <nav className="scroll-slim flex-1 overflow-y-auto px-3 pb-3">
        <NavItem
          href="/"
          icon={<MessagesSquare className="h-4 w-4" />}
          label="All Conversations"
          active={pathname === "/"}
          badge={16}
        />
        <NavItem href="/" icon={<AtSign className="h-4 w-4" />} label="Mentions" badge={3} />
        <NavItem href="/" icon={<MailWarning className="h-4 w-4" />} label="Unattended" />
        <NavItem
          href="/contacts"
          icon={<Contact className="h-4 w-4" />}
          label="Contacts"
          active={pathname === "/contacts"}
        />

        <p className="px-2.5 pb-1 pt-5 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
          Folders
        </p>
        <NavItem href="/" icon={<Folder className="h-4 w-4" />} label="Priority Conversations" />
        <NavItem href="/" icon={<Folder className="h-4 w-4" />} label="Leads Inbox" />

        <p className="px-2.5 pb-1 pt-5 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
          Teams
        </p>
        {teams.map((team) => (
          <NavItem
            key={team.id}
            href="/"
            icon={<span className="text-sm leading-none">{team.emoji}</span>}
            label={team.name}
          />
        ))}
        <button
          type="button"
          className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-sm text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
        >
          <Plus className="h-4 w-4" /> New team
        </button>

        <p className="px-2.5 pb-1 pt-5 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
          Inboxes
        </p>
        {inboxes.map((inbox) => (
          <NavItem
            key={inbox.id}
            href="/"
            icon={<ChannelIcon channel={inbox.channel} className="h-4 w-4" />}
            label={inbox.name}
          />
        ))}
        <button
          type="button"
          className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-sm text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
        >
          <Plus className="h-4 w-4" /> New inbox
        </button>

        <p className="px-2.5 pb-1 pt-5 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
          Labels
        </p>
        {labels.slice(0, 4).map((label) => (
          <NavItem
            key={label.id}
            href="/"
            icon={
              <span
                className="h-2.5 w-2.5 rounded-[3px]"
                style={{ backgroundColor: label.color }}
              />
            }
            label={label.name}
          />
        ))}

        <p className="px-2.5 pb-1 pt-5 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
          Workspace
        </p>
        <NavItem href="/" icon={<InboxIcon className="h-4 w-4" />} label="My Inbox" />
        <NavItem href="/" icon={<Users className="h-4 w-4" />} label="Teams" />
        <NavItem href="/" icon={<ChartColumn className="h-4 w-4" />} label="Reports" />
      </nav>

      <div className="border-t border-slate-200 px-3 py-2.5 dark:border-slate-800">
        <div className="flex items-center gap-1 pb-2">
          <button
            type="button"
            onClick={onNavigate}
            className="flex flex-1 items-center gap-2.5 rounded-lg px-2 py-1 text-sm text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <HelpCircle className="h-4 w-4 text-slate-500" /> Help Center
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            title={dark ? "Switch to light" : "Switch to dark"}
            aria-label="Toggle theme"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            title="Settings (demo)"
          >
            <Settings className="h-4 w-4" />
          </button>
          <button
            type="button"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            title="Notifications (demo)"
          >
            <Bell className="h-4 w-4" />
          </button>
        </div>
        <div className="flex items-center gap-2.5 rounded-lg px-2 py-1.5">
          <Avatar name={currentUser.name} size="sm" online />
          <span className="min-w-0">
            <span className="block truncate text-sm font-medium leading-tight">
              {currentUser.name}
            </span>
            <span className="block truncate text-xs leading-tight text-slate-500 dark:text-slate-400">
              {currentUser.email}
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}

export function DashboardShell({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-white dark:bg-slate-950">
      <aside className="hidden w-[264px] shrink-0 border-r border-slate-200 bg-white lg:block dark:border-slate-800 dark:bg-slate-900">
        <SidebarContent />
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="absolute inset-0 bg-slate-950/50"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative w-[264px] bg-white dark:bg-slate-900">
            <SidebarContent onNavigate={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-2 border-b border-slate-200 px-3 py-2 lg:hidden dark:border-slate-800">
          <button
            type="button"
            className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation"
          >
            <Menu className="h-5 w-5" />
          </button>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-white">
            <MessageCircle className="h-4 w-4" />
          </span>
          <span className="text-sm font-semibold">Chatura</span>
          <span className="ml-auto flex gap-1">
            <Link
              href="/"
              className="rounded-lg px-2.5 py-1.5 text-sm text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Inbox
            </Link>
            <Link
              href="/contacts"
              className="rounded-lg px-2.5 py-1.5 text-sm text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Contacts
            </Link>
          </span>
        </header>
        <main className="flex min-h-0 flex-1 flex-col">{children}</main>
      </div>
    </div>
  );
}
