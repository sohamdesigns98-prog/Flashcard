import { ChevronDown } from "lucide-react"

import { cn } from "@/lib/utils"

function Select({ className, children, ...props }) {
  return (
    <div className="relative">
      <select
        data-slot="select"
        className={cn(
          "flex h-11 w-full appearance-none rounded-[1.2rem] border border-stone-200 bg-white px-4 pr-10 text-sm text-stone-900 shadow-[0_10px_18px_-18px_rgba(28,25,23,0.12)] outline-none transition focus:border-[#C7F464] focus:bg-white focus:ring-4 focus:ring-[#EAF8C8] disabled:cursor-not-allowed disabled:bg-stone-100 disabled:opacity-70",
          className
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-stone-500" />
    </div>
  )
}

export { Select }
