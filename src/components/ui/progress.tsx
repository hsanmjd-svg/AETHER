"use client";

import * as React from "react";
import { cn } from "./utils";

function Progress({
  className,
  value = 0,
  max = 100,
  ...props
}: {
  className?: string;
  value?: number;
  max?: number;
}) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div
      className={cn(
        "bg-white/5 relative h-2 w-full overflow-hidden rounded-full border border-white/10",
        className,
      )}
      {...props}
    >
      <div
        className="bg-white/20 h-full w-full flex-1 transition-all duration-300 ease-in-out"
        style={{ transform: `translateX(-${100 - percentage}%)` }}
      />
    </div>
  );
}

export { Progress };