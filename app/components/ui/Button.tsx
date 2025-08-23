"use client";
import { cn } from "@/app/lib/utils";

// Ensure cn returns string | undefined, not void
import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  asChild?: boolean;
}

export function Button({
  className,
  variant = "primary",
  asChild,
  ...props
}: ButtonProps) {
  const base =
    "px-6 py-3 rounded-md font-medium transition-colors duration-200";
  const variants = {
    primary: "bg-purple-600 text-white hover:bg-purple-700",
    secondary: "bg-gray-200 text-gray-900 hover:bg-gray-300",
  };

  if (asChild) {
    const Comp = (props as any).children.type || "a";
    return (
      <Comp className={cn(base, variants[variant], className)} {...props}>
        {(props as any).children.props.children}
      </Comp>
    );
  }

  return (
    <button className={cn(base, variants[variant], className)} {...props} />
  );
}
