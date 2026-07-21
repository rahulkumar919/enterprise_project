import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
}

export default function Card({
  hover = true,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "bg-surface rounded-[var(--radius-card)] border border-border p-6",
        hover && "card-shadow",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
