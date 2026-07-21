"use client";

import { ButtonHTMLAttributes, AnchorHTMLAttributes, ElementType } from "react";
import { cn } from "@/lib/utils";

type ButtonBaseProps = {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  children: React.ReactNode;
};

// Overload: renders as <a> when `as="a"` is passed
type AsAnchor = ButtonBaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { as: "a" };

// Overload: renders as <button> (default)
type AsButton = ButtonBaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { as?: "button" };

type ButtonProps = AsAnchor | AsButton;

export default function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  as: Tag = "button",
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center font-semibold rounded-[var(--radius-btn)] transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary:
      "bg-brand-600 text-white hover:bg-brand-700 active:bg-brand-800 shadow-sm hover:shadow-md",
    outline:
      "border-2 border-brand-600 text-brand-600 hover:bg-brand-50 active:bg-brand-100",
    ghost: "text-brand-600 hover:bg-brand-50 active:bg-brand-100",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm gap-1.5",
    md: "px-6 py-3 text-base gap-2",
    lg: "px-8 py-4 text-lg gap-2.5",
  };

  const Comp = Tag as ElementType;

  return (
    <Comp
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </Comp>
  );
}
