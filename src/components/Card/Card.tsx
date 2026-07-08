import { type HTMLAttributes, forwardRef } from "react";
import { cn } from "../../lib/cn";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Adds a decorative gradient stripe across the top of the card. */
  accent?: boolean;
  /** Adds a hover lift + glow for clickable cards. */
  interactive?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, accent = false, interactive = false, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "relative overflow-hidden rounded-lg border border-border bg-surface p-6 shadow-sm text-fg",
          interactive &&
            "transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-glow-brand cursor-pointer",
          className
        )}
        {...props}
      >
        {accent && (
          <div className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-brand-500 via-accent-500 to-highlight-500" />
        )}
        {children}
      </div>
    );
  }
);
Card.displayName = "Card";

export const CardTitle = forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => {
    return (
      <h3
        ref={ref}
        className={cn("text-lg font-semibold text-fg", className)}
        {...props}
      />
    );
  }
);
CardTitle.displayName = "CardTitle";

export const CardDescription = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => {
    return (
      <p
        ref={ref}
        className={cn("text-sm text-fg-muted", className)}
        {...props}
      />
    );
  }
);
CardDescription.displayName = "CardDescription";
