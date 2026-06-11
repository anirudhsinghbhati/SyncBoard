import * as React from "react";
import { cn } from "@/lib/utils";

export function ChartContainer({
  config,
  className,
  children,
  ...props
}: {
  config: Record<string, { label: string; color?: string }>;
  className?: string;
  children: React.ReactNode;
  [key: string]: any;
}) {
  return (
    <div className={cn("w-full h-full", className)} {...props}>
      <style>
        {Object.entries(config)
          .map(
            ([key, val]) =>
              val.color &&
              `:root { --color-${key}: ${val.color}; }`
          )
          .join("\n")}
      </style>
      {children}
    </div>
  );
}

export function ChartTooltip({ ...props }) {
  return <div className="hidden" {...props} />;
}
