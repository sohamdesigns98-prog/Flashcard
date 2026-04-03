import * as React from "react"
import { cva } from "class-variance-authority";
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-full border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all duration-200 outline-none select-none focus-visible:border-ring focus-visible:ring-4 focus-visible:ring-ring/35 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-45 aria-invalid:border-destructive aria-invalid:ring-4 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-[#C7F464] text-[#171717] shadow-[0_14px_24px_-18px_rgba(28,25,23,0.28)] hover:bg-[#b8e657] active:bg-[#a9d84c]",
        neutral:
          "bg-stone-950 text-white shadow-[0_14px_24px_-18px_rgba(28,25,23,0.7)] hover:bg-stone-800 active:bg-stone-900",
        outline:
          "border-stone-300 bg-white text-stone-700 shadow-[0_8px_20px_-18px_rgba(28,25,23,0.18)] hover:bg-stone-50 hover:text-stone-950 active:bg-stone-100 aria-expanded:bg-stone-100 aria-expanded:text-stone-950 dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
        secondary:
          "bg-stone-100 text-stone-800 hover:bg-stone-200 active:bg-stone-300 aria-expanded:bg-stone-200 aria-expanded:text-stone-900",
        ghost:
          "text-stone-500 hover:bg-stone-100/90 hover:text-stone-900 active:bg-stone-200 aria-expanded:bg-stone-100 aria-expanded:text-stone-900 dark:hover:bg-muted/50",
        destructive:
          "bg-rose-50 text-rose-700 hover:bg-rose-100 active:bg-rose-200 focus-visible:border-rose-300 focus-visible:ring-rose-200 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default:
          "h-10 gap-1.5 px-4 in-data-[slot=button-group]:rounded-full has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3",
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),8px)] px-2 text-xs in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-9 gap-1 rounded-full px-3 in-data-[slot=button-group]:rounded-full has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        lg: "h-11 gap-1.5 px-5 has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4",
        icon: "size-9",
        "icon-xs":
          "size-6 rounded-[min(var(--radius-md),8px)] in-data-[slot=button-group]:rounded-md [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-8 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-md",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props} />
  );
}

export { Button, buttonVariants }
