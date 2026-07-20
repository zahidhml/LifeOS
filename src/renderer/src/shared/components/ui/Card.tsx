import React from "react";
import { cn } from "../../utils/cn";
import { motion, HTMLMotionProps } from "framer-motion";

export const Card = React.forwardRef<
  HTMLDivElement,
  HTMLMotionProps<"div"> & { interactive?: boolean; glass?: boolean }
>(({ className, interactive = false, glass = false, ...props }, ref) => (
  <motion.div
    ref={ref}
    whileHover={interactive ? { scale: 1.01, y: -2 } : {}}
    transition={{ type: "spring", stiffness: 300, damping: 30 }}
    className={cn(
      "rounded-2xl border transition-colors",
      glass
        ? "glass text-primary"
        : "bg-surface border-default text-primary shadow-sm",
      interactive &&
        "cursor-pointer hover:shadow-md hover:border-primary-200 dark:hover:border-primary-800",
      className,
    )}
    {...props}
  />
));
Card.displayName = "Card";

export const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-6", className)}
    {...props}
  />
));
CardHeader.displayName = "CardHeader";

export const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      "text-h3 font-semibold leading-none tracking-tight",
      className,
    )}
    {...props}
  />
));
CardTitle.displayName = "CardTitle";

export const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
));
CardContent.displayName = "CardContent";
