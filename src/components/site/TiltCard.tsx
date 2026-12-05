import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Kept for compatibility: cards are now flat, so this is a plain wrapper. */
export function TiltCard({ children, className }: { children: ReactNode; className?: string; max?: number }) {
  return <div className={cn(className)}>{children}</div>;
}
