import { ArrowUpRight, MessageCircle } from "lucide-react";
import { container, REPO } from "./shared";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur">
      <div className={`${container} flex h-16 items-center gap-6`}>
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-primary text-primary-foreground">
            <MessageCircle className="h-4 w-4" />
          </span>
          <span className="text-lg font-semibold tracking-tight">chatura</span>
        </a>
        <nav className="ml-4 hidden items-center gap-6 text-sm text-body md:flex">
          <a href="#channels" className="transition-colors hover:text-foreground">Channels</a>
          <a href="#copilot" className="transition-colors hover:text-foreground">Copilot</a>
          <a href="#deploy" className="transition-colors hover:text-foreground">Deploy</a>
          <a href="#help-center" className="transition-colors hover:text-foreground">Help Center</a>
        </nav>
        <div className="ml-auto flex items-center gap-4">
          <a
            href={REPO}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1 text-sm text-body transition-colors hover:text-foreground lg:inline-flex"
          >
            GitHub <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={REPO}
            target="_blank"
            rel="noreferrer"
            className="rounded-sm bg-primary px-3.5 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Get the code
          </a>
        </div>
      </div>
    </header>
  );
}
