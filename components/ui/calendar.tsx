"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

/**
 * Minimal calendar placeholder. The app does not use a date picker.
 * To add a full calendar later: pnpm add react-day-picker date-fns && npx shadcn@latest add calendar
 */
function Calendar({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      role="application"
      aria-label="Calendar"
      className={cn("p-3", className)}
      {...props}
    />
  )
}
Calendar.displayName = "Calendar"

export { Calendar }
