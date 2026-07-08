import { type ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "../../lib/cn";

export type ButtonVariant = "primary" | "accent" | "secondary" | "outline" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-linear-to-br from-brand-400 to-brand-600 text-neutral-900 hover:shadow-glow-brand hover:scale-[1.03] active:scale-95",
  accent:
    "bg-linear-to-br from-accent-400 to-highlight-400 text-neutral-900 hover:shadow-glow-accent hover:scale-[1.03] active:scale-95",
  secondary:
    "bg-surface text-fg hover:bg-neutral-700 active:bg-neutral-600 hover:scale-[1.02] active:scale-95",
  outline:
    "bg-transparent text-fg border border-border hover:bg-surface hover:border-brand-500 hover:scale-[1.02] active:scale-95",
  ghost: "bg-transparent text-fg hover:bg-surface hover:scale-[1.02] active:scale-95",
  danger:
    "bg-danger-500 text-neutral-900 hover:shadow-glow-danger hover:scale-[1.03] active:scale-95",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-base",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-all duration-200 ease-out",
          "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500",
          "disabled:opacity-50 disabled:pointer-events-none disabled:hover:scale-100 disabled:hover:shadow-none",
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
