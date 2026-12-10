import type { ReactNode } from "react";

export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const shot = (name: string) => `${BASE}/shots/${name}.png`;
export const REPO = "https://github.com/temidayoxyz/chatura";

export const container = "mx-auto w-full max-w-6xl px-5 lg:px-8";

export function Eyebrow({
  icon,
  children,
  dark = false,
}: {
  icon?: ReactNode;
  children: ReactNode;
  dark?: boolean;
}) {
  return (
    <span
      className={
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.08em] " +
        (dark
          ? "border-white/25 bg-white/5 text-primary-foreground"
          : "border-border bg-card text-body")
      }
    >
      {icon}
      {children}
    </span>
  );
}

export function Shot({
  src,
  alt,
  url,
  imgClassName = "aspect-[16/10]",
  className = "",
}: {
  src: string;
  alt: string;
  url: string;
  imgClassName?: string;
  className?: string;
}) {
  return (
    <figure
      className={`overflow-hidden rounded-lg border border-border bg-card shadow-[0_2px_4px_rgba(0,0,0,0.06),0_16px_40px_-16px_rgba(0,0,0,0.18)] ${className}`}
    >
      <div className="flex items-center gap-2 border-b border-border bg-card px-3 py-2">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full border border-border bg-secondary" />
          <span className="h-2.5 w-2.5 rounded-full border border-border bg-secondary" />
          <span className="h-2.5 w-2.5 rounded-full border border-border bg-secondary" />
        </span>
        <span className="mx-auto truncate rounded-full bg-secondary px-3 py-1 font-mono text-[10px] text-mute">
          {url}
        </span>
        <span className="w-10 shrink-0" />
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className={`block w-full object-cover object-top ${imgClassName}`} />
    </figure>
  );
}

export function NumItem({ n, title, text }: { n: string; title: string; text: string }) {
  return (
    <div className="flex gap-4">
      <span className="pt-0.5 font-mono text-xs font-medium text-faint">{n}</span>
      <div>
        <h3 className="text-base font-semibold tracking-tight">{title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-body">{text}</p>
      </div>
    </div>
  );
}

export function Halftone({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute ${className}`}
      style={{
        backgroundImage: "radial-gradient(circle, #d9d9d9 1.2px, transparent 1.3px)",
        backgroundSize: "11px 11px",
      }}
    />
  );
}
