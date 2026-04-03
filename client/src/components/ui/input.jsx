import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type = "text", ...props }) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "flex h-11 w-full rounded-[1.2rem] border border-stone-200 bg-white px-4 text-sm text-stone-900 shadow-[0_10px_18px_-18px_rgba(28,25,23,0.12)] outline-none transition placeholder:text-stone-400 focus:border-[#C7F464] focus:bg-white focus:ring-4 focus:ring-[#EAF8C8] disabled:cursor-not-allowed disabled:bg-stone-100 disabled:opacity-70",
        className
      )}
      {...props}
    />
  )
}

export { Input }
