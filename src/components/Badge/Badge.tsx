import { type HTMLAttributes, forwardRef } from "react";
import { cn } from "../../lib/cn";

export type BadgeVariant =
  | "neutral"
  | "brand"
  | "accent"
  | "highlight"
  | "success"
  | "warning"
  | "danger"
  | "info";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  /** Adds a colored glow ring for extra emphasis, e.g. "new" or featured tags. */
  glow?: boolean;
}

const variantStyles: Record<BadgeVariant, string> = {
  neutral: "bg-surface text-fg-muted",
  brand: "bg-brand-500/15 text-brand-300",
  accent: "bg-accent-500/15 text-accent-300",
  highlight: "bg-highlight-500/15 text-highlight-300",
  success: "bg-success-500/15 text-success-500",
  warning: "bg-warning-500/15 text-warning-500",
  danger: "bg-danger-500/15 text-danger-500",
  info: "bg-info-500/15 text-info-500",
};

const glowStyles: Partial<Record<BadgeVariant, string>> = {
  brand: "shadow-glow-brand",
  accent: "shadow-glow-accent",
  highlight: "shadow-glow-highlight",
  danger: "shadow-glow-danger",
};

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = "neutral", glow = false, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
          variantStyles[variant],
          glow && glowStyles[variant],
          className
        )}
        {...props}
      />
    );
  }
);
Badge.displayName = "Badge";
