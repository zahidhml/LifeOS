import React from "react";
import { cn } from "../../utils/cn";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, label, error, ...props }, ref) => {
    return (
      <div className="w-full flex flex-col gap-1.5">
        {label && (
          <label className="text-sm font-medium text-primary">{label}</label>
        )}
        <input
          type={type}
          className={cn(
            "flex h-10 w-full rounded-md border bg-transparent px-3 py-2 text-sm text-primary placeholder:text-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50 focus:border-primary-500 disabled:cursor-not-allowed disabled:opacity-50 transition-colors",
            error
              ? "border-danger-500 focus-visible:ring-danger-500/50 focus:border-danger-500"
              : "border-default",
            className,
          )}
          ref={ref}
          {...props}
        />
        {error && (
          <span className="text-xs text-danger-500 font-medium">{error}</span>
        )}
      </div>
    );
  },
);
Input.displayName = "Input";
