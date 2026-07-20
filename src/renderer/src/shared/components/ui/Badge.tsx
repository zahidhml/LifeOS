import React from "react";
import { cn } from "../../utils/cn";

export const Badge: React.FC<
  React.HTMLAttributes<HTMLDivElement> & {
    variant?: "default" | "primary" | "success" | "warning" | "danger" | "info";
  }
> = ({ className, variant = "default", ...props }) => {
  const variants = {
    default:
      "bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-300",
    primary:
      "bg-primary-100 text-primary-800 dark:bg-primary-900/30 dark:text-primary-300",
    success:
      "bg-success-100 text-success-800 dark:bg-success-900/30 dark:text-success-300",
    warning:
      "bg-warning-100 text-warning-800 dark:bg-warning-900/30 dark:text-warning-300",
    danger:
      "bg-danger-100 text-danger-800 dark:bg-danger-900/30 dark:text-danger-300",
    info: "bg-info-100 text-info-800 dark:bg-info-900/30 dark:text-info-300",
  };
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-caption transition-colors",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
};
