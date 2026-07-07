import { type InputHTMLAttributes, forwardRef, useId } from "react";
import { cn } from "../../lib/cn";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-fg-muted">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={!!error}
          className={cn(
            "h-10 rounded-md border border-border bg-surface px-3 text-sm text-fg",
            "placeholder:text-fg-muted",
            "focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-brand-500",
            "disabled:opacity-50 disabled:pointer-events-none",
            error && "border-danger-500",
            className
          )}
          {...props}
        />
        {error && <span className="text-sm text-danger-500">{error}</span>}
      </div>
    );
  }
);
Input.displayName = "Input";
