import type { HTMLAttributes } from "react";
import { cn } from "@/utils/cn";

type BadgeVariant = "neutral" | "accent" | "success" | "danger";

const variantStyles: Record<BadgeVariant, string> = {
  neutral: "border-border bg-panel2 text-secondary",
  accent: "border-accent/30 bg-accent/10 text-accent",
  success: "border-success/30 bg-success/10 text-success",
  danger: "border-danger/30 bg-danger/10 text-danger"
};

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export function Badge({ className, variant = "neutral", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm border px-2 py-1 text-[11px] font-medium uppercase tracking-[0.08em]",
        variantStyles[variant],
        className
      )}
      {...props}
    />
  );
}
