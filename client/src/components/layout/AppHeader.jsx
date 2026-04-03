import { BookOpenText } from "lucide-react"

import { Badge } from "@/components/ui/badge"

function AppHeader() {
  return (
    <header className="rounded-[1.75rem] border border-white/70 bg-white/70 px-5 py-4 shadow-sm backdrop-blur sm:px-6">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-4">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-stone-950 text-white shadow-sm">
            <BookOpenText className="size-5" />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-semibold tracking-tight text-slate-950">
                RecallDeck
              </h2>
              <Badge variant="outline" className="border-stone-200 bg-stone-50 text-stone-700">
                Study Mode
              </Badge>
            </div>
            <p className="text-sm text-slate-500">Quick decks for curious minds</p>
          </div>
        </div>
      </div>
    </header>
  )
}

export default AppHeader
