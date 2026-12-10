import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

const AVATAR_CLASSES = [
  "bg-neutral-900 text-white",
  "bg-neutral-700 text-white",
  "bg-neutral-500 text-white",
  "bg-neutral-300 text-neutral-800",
  "bg-neutral-800 text-white",
  "bg-neutral-600 text-white",
  "bg-neutral-400 text-white",
  "bg-neutral-200 text-neutral-700",
];

export function avatarClass(seed: string) {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  return AVATAR_CLASSES[hash % AVATAR_CLASSES.length];
}

export function firstLine(body: string) {
  const line = body.trim().split("\n")[0] ?? "";
  return line.length > 80 ? `${line.slice(0, 80)}…` : line;
}
