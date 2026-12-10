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
import { Input } from "./ui/input";
import {
  conversations as seedConversations,
  currentUser,
  hasMention,
  inboxes,
  isUnattended,
  labels,
  teams,
} from "@/lib/data";
import { cn } from "@/lib/utils";

function NavItem({
  href,
  icon,
  label,
  badge,
  active,
  onClick,
}: {
  href: string;
  icon: ReactNode;
  label: string;
  badge?: number;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "flex items-center gap-2.5 rounded-sm px-2.5 py-1.5 text-sm transition-colors",
        active
          ? "bg-secondary font-medium text-foreground"
          : "text-body hover:bg-accent hover:text-accent-foreground",
      )}
    >
      <span className={cn("text-mute", active && "text-foreground")}>{icon}</span>
      <span className="flex-1 truncate">{label}</span>
      {typeof badge === "number" && (
        <span className="rounded-full bg-secondary px-1.5 py-0.5 font-mono text-[10px] leading-none text-mute">
          {badge}
        </span>
      )}
    </Link>
  );
}

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="px-2.5 pb-1.5 pt-5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-faint">
      {children}
    </p>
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

  const openCount = seedConversations.filter((c) => c.status === "open").length;
  const mentionsCount = seedConversations.filter(
    (c) => c.status === "open" && hasMention(c),
  ).length;
  const unattendedCount = seedConversations.filter(isUnattended).length;

  return (
    <div className="flex h-full flex-col bg-card">
      {/* Workspace switcher */}
      <div className="flex items-center gap-2 px-3 pb-2 pt-3">
        <button
          type="button"
          className="flex min-w-0 flex-1 items-center gap-2.5 rounded-sm px-1.5 py-1 text-left hover:bg-accent"
          title="Switch workspace (demo)"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-primary text-primary-foreground">
            <MessageCircle className="h-4 w-4" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-mono text-[10px] uppercase leading-tight tracking-[0.08em] text-faint">
              Currently viewing
            </span>
            <span className="block truncate text-sm font-semibold leading-tight tracking-tight">
              PaperLayer Inc
            </span>
          </span>
          <ChevronDown className="h-4 w-4 shrink-0 text-mute" />
        </button>
      </div>

      <div className="flex items-center gap-2 px-3 pb-3">
        <label className="relative flex-1">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
          <Input className="h-8 bg-background pl-8 text-[13px]" placeholder="Search…" />
        </label>
        <button
          type="button"
          className="rounded-sm border border-input bg-background p-1.5 text-mute transition-colors hover:bg-accent hover:text-accent-foreground"
          title="New conversation (demo)"
        >
          <SquarePen className="h-4 w-4" />
        </button>
      </div>

      <nav className="scroll-slim flex-1 overflow-y-auto px-3 pb-3">
        <NavItem
          href="/?view=all"
          onClick={onNavigate}
          icon={<MessagesSquare className="h-4 w-4" />}
          label="All Conversations"
          active={pathname === "/"}
          badge={openCount}
        />
        <NavItem
          href="/?view=mentions"
          onClick={onNavigate}
          icon={<AtSign className="h-4 w-4" />}
          label="Mentions"
          badge={mentionsCount}
        />
        <NavItem
          href="/?view=unattended"
          onClick={onNavigate}
          icon={<MailWarning className="h-4 w-4" />}
          label="Unattended"
          badge={unattendedCount}
        />
        <NavItem
          href="/contacts"
          onClick={onNavigate}
          icon={<Contact className="h-4 w-4" />}
          label="Contacts"
          active={pathname === "/contacts"}
        />

        <SectionLabel>Folders</SectionLabel>
        <NavItem
          href="/?folder=priority"
          onClick={onNavigate}
          icon={<Folder className="h-4 w-4" />}
          label="Priority Conversations"
        />
        <NavItem
          href="/?folder=leads"
          onClick={onNavigate}
          icon={<Folder className="h-4 w-4" />}
          label="Leads Inbox"
        />

        <SectionLabel>Teams</SectionLabel>
        {teams.map((team) => (
          <NavItem
            key={team.id}
            href={`/?team=${team.id}`}
            onClick={onNavigate}
            icon={
              <span className="flex h-5 w-5 items-center justify-center rounded-sm bg-secondary text-[10px] font-semibold uppercase text-body">
                {team.name.charAt(0)}
              </span>
            }
            label={team.name}
          />
        ))}
        <button
          type="button"
          className="flex items-center gap-2.5 rounded-sm px-2.5 py-1.5 text-sm text-mute transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          <Plus className="h-4 w-4" /> New team
        </button>

        <SectionLabel>Inboxes</SectionLabel>
        {inboxes.map((inbox) => (
          <NavItem
            key={inbox.id}
            href={`/?inbox=${inbox.id}`}
            onClick={onNavigate}
            icon={<ChannelIcon channel={inbox.channel} className="h-4 w-4" />}
            label={inbox.name}
          />
        ))}
        <button
          type="button"
          className="flex items-center gap-2.5 rounded-sm px-2.5 py-1.5 text-sm text-mute transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          <Plus className="h-4 w-4" /> New inbox
        </button>

        <SectionLabel>Labels</SectionLabel>
        {labels.map((label) => (
          <NavItem
            key={label.id}
            href={`/?label=${label.id}`}
            onClick={onNavigate}
            icon={
              <span
                className="h-2.5 w-2.5 rounded-[3px]"
                style={{ backgroundColor: label.color }}
              />
            }
            label={label.name}
          />
        ))}

        <SectionLabel>Workspace</SectionLabel>
        <NavItem
          href="/?view=mine"
          onClick={onNavigate}
          icon={<InboxIcon className="h-4 w-4" />}
          label="My Inbox"
        />
        <NavItem
          href="/teams"
          onClick={onNavigate}
          icon={<Users className="h-4 w-4" />}
          label="Teams"
          active={pathname === "/teams"}
        />
        <NavItem
          href="/reports"
          onClick={onNavigate}
          icon={<ChartColumn className="h-4 w-4" />}
          label="Reports"
          active={pathname === "/reports"}
        />
      </nav>

      <div className="border-t border-border px-3 py-2.5">
        <div className="flex items-center gap-1 pb-2">
          <button
            type="button"
            onClick={onNavigate}
            className="flex flex-1 items-center gap-2.5 rounded-sm px-2 py-1 text-sm text-body transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            <HelpCircle className="h-4 w-4 text-mute" /> Help Center
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-sm p-1.5 text-mute transition-colors hover:bg-accent hover:text-accent-foreground"
            title={dark ? "Switch to light" : "Switch to dark"}
            aria-label="Toggle theme"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            className="rounded-sm p-1.5 text-mute transition-colors hover:bg-accent hover:text-accent-foreground"
            title="Settings (demo)"
          >
            <Settings className="h-4 w-4" />
          </button>
          <button
            type="button"
            className="rounded-sm p-1.5 text-mute transition-colors hover:bg-accent hover:text-accent-foreground"
            title="Notifications (demo)"
          >
            <Bell className="h-4 w-4" />
          </button>
        </div>
        <div className="flex items-center gap-2.5 rounded-sm px-2 py-1.5">
          <Avatar name={currentUser.name} size="sm" online />
          <span className="min-w-0">
            <span className="block truncate text-sm font-medium leading-tight tracking-tight">
              {currentUser.name}
            </span>
            <span className="block truncate text-xs leading-tight text-mute">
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
    <div className="flex h-screen overflow-hidden bg-background">
      <aside className="hidden w-[264px] shrink-0 border-r border-border lg:block">
        <SidebarContent />
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative w-[264px] border-r border-border bg-card">
            <SidebarContent onNavigate={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-2 border-b border-border px-3 py-2 lg:hidden">
          <button
            type="button"
            className="rounded-sm p-1.5 text-body transition-colors hover:bg-accent hover:text-accent-foreground"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation"
          >
            <Menu className="h-5 w-5" />
          </button>
          <span className="flex h-7 w-7 items-center justify-center rounded-sm bg-primary text-primary-foreground">
            <MessageCircle className="h-4 w-4" />
          </span>
          <span className="text-sm font-semibold tracking-tight">Chatura</span>
          <span className="ml-auto flex gap-1">
            <Link
              href="/"
              className="rounded-sm px-2.5 py-1.5 text-sm text-body transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              Inbox
            </Link>
            <Link
              href="/contacts"
              className="rounded-sm px-2.5 py-1.5 text-sm text-body transition-colors hover:bg-accent hover:text-accent-foreground"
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
