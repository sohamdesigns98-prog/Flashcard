import { AlertCircle, CheckCircle2, Info } from "lucide-react"

import { Button } from "@/components/ui/button"

const bannerStyles = {
  success: {
    icon: CheckCircle2,
    wrapper: "border-[#D7F29F] bg-[#F5FCE8] text-stone-900",
    iconClass: "text-stone-800",
  },
  error: {
    icon: AlertCircle,
    wrapper: "border-rose-200 bg-rose-50/90 text-rose-900",
    iconClass: "text-rose-600",
  },
  info: {
    icon: Info,
    wrapper: "border-stone-200 bg-white/80 text-stone-800",
    iconClass: "text-stone-500",
  },
}

function StatusBanner({ type = "info", title, message, onDismiss }) {
  const config = bannerStyles[type] ?? bannerStyles.info
  const Icon = config.icon

  return (
    <div
      role={type === "error" ? "alert" : "status"}
      className={`flex flex-col gap-4 rounded-[1.6rem] border px-5 py-4 shadow-[0_18px_32px_-28px_rgba(61,45,29,0.45)] sm:flex-row sm:items-start sm:justify-between ${config.wrapper}`}
    >
      <div className="flex items-start gap-3">
        <Icon className={`mt-0.5 size-5 shrink-0 ${config.iconClass}`} />
        <div className="space-y-1">
          <p className="text-sm font-semibold">{title}</p>
          <p className="text-sm leading-6 opacity-90">{message}</p>
        </div>
      </div>

      {onDismiss ? (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onDismiss}
          className="self-start text-current hover:bg-stone-900/5"
        >
          Dismiss
        </Button>
      ) : null}
    </div>
  )
}

export default StatusBanner
