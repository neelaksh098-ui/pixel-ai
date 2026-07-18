"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost" | "glass" | "danger";
  size?: "sm" | "md" | "icon";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all disabled:cursor-not-allowed disabled:opacity-40",
          variant === "primary" &&
            "bg-pixel-grad text-space-950 hover:brightness-110 active:scale-[0.98]",
          variant === "ghost" && "text-white/70 hover:bg-white/5 hover:text-white",
          variant === "glass" && "glass text-white/85 hover:bg-white/10",
          variant === "danger" && "bg-red-500/15 text-red-400 hover:bg-red-500/25",
          size === "sm" && "px-3 py-1.5 text-xs",
          size === "md" && "px-4 py-2.5 text-sm",
          size === "icon" && "h-9 w-9 p-0",
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export default Button;
