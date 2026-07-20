import React from "react";
import { cn } from "../../utils/cn";
import { motion, HTMLMotionProps } from "framer-motion";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg" | "icon";
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading,
      children,
      disabled,
      ...props
    },
    ref,
  ) => {
    const variants = {
      primary:
        "bg-primary-500 text-white hover:bg-primary-600 focus-visible:ring-primary-500/50 shadow-sm hover:shadow-md hover:shadow-primary-500/20",
      secondary:
        "bg-secondary-500 text-white hover:bg-secondary-600 focus-visible:ring-secondary-500/50 shadow-sm hover:shadow-md hover:shadow-secondary-500/20",
      outline:
        "border border-default bg-surface text-primary hover:bg-surface-glass focus-visible:ring-primary-500/50 shadow-xs",
      ghost:
        "text-primary hover:bg-slate-100 dark:hover:bg-slate-800 focus-visible:ring-primary-500/50",
      danger:
        "bg-danger-500 text-white hover:bg-danger-600 focus-visible:ring-danger-500/50 shadow-sm hover:shadow-md hover:shadow-danger-500/20",
    };

    const sizes = {
      sm: "h-8 px-3 text-sm",
      md: "h-10 px-4 py-2 text-base",
      lg: "h-12 px-6 text-lg",
      icon: "h-10 w-10",
    };

    return (
      <motion.button
        whileHover={!disabled && !isLoading ? { y: -1, scale: 1.01 } : {}}
        whileTap={!disabled && !isLoading ? { scale: 0.97 } : {}}
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          "inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-app disabled:opacity-50 disabled:pointer-events-none",
          variants[variant],
          sizes[size],
          className,
        )}
        {...(props as HTMLMotionProps<"button">)}
      >
        {isLoading ? (
          <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        ) : null}
        {children}
      </motion.button>
    );
  },
);
Button.displayName = "Button";
