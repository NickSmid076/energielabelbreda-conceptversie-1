import { type ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-2.5 border-l-2 border-accent py-0.5 pl-3 text-xs font-semibold tracking-[0.08em] text-primary uppercase",
        className
      )}
    >
      {children}
    </span>
  );
}
