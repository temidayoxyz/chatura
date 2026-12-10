import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/** Chatura text input (shadcn/ui pattern — see DESIGN.md text-input). */
export function Input({ className, type = "text", ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      type={type}
      className={cn(
        "flex h-9 w-full rounded-sm border border-input bg-background px-3 py-1 text-sm text-foreground shadow-none transition-colors outline-none placeholder:text-faint focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}
