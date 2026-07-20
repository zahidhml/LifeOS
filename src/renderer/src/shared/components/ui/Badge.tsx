import React from "react";
import { cn } from "../../utils/cn";

export const Badge: React.FC<
  React.HTMLAttributes<HTMLDivElement> & {
    variant?: "default" | "success" | "warning" | "danger";
  }
> = ({ className, variant = "default", ...props }) => {
  const variants = {
    default:
      "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300",
    success:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    warning:
      "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300",
    danger: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
  };
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
};
