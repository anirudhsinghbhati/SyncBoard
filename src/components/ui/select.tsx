import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function Select({ children, ...props }: { children: React.ReactNode }) {
  return <div className="relative w-full" {...props}>{children}</div>;
}

export function SelectTrigger({
  className,
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(
        "flex h-11 w-full items-center justify-between rounded-md border border-neutral-200 bg-white px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-neutral-950 disabled:cursor-not-allowed disabled:opacity-50 text-left",
        className
      )}
      type="button"
      {...props}
    >
      {children}
      <ChevronDown className="h-4 w-4 opacity-50" />
    </button>
  );
}

export function SelectValue({
  placeholder,
  children,
  ...props
}: {
  placeholder?: string;
  children?: React.ReactNode;
}) {
  return (
    <span className="text-sm text-neutral-950" {...props}>
      {children || placeholder}
    </span>
  );
}
