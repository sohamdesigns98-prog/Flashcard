import { useState } from "react"
import { Eye, EyeOff, Pencil, Trash2 } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

function FlashcardItem({ card, onEdit, onDelete }) {
  const [isAnswerVisible, setIsAnswerVisible] = useState(false)

  function toggleAnswer() {
    setIsAnswerVisible((currentValue) => !currentValue)
  }

  return (
    <Card className="rounded-[1.75rem] border border-slate-200/80 bg-white/95 shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:shadow-md">
      <CardHeader className="space-y-2">
        <div className="flex flex-wrap items-center gap-1">
          <Badge variant="outline" className="border-stone-200 bg-stone-50 text-stone-700">
            {card.category}
          </Badge>
        </div>

        <div className="flex min-h-[2rem] items-start">
          <CardTitle className="text-xl font-semibold leading-tight text-slate-950">
            {card.question}
          </CardTitle>
        </div>
      </CardHeader>

      <CardContent className="space-y-1.5">
        <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4">
          <button
            type="button"
            onClick={toggleAnswer}
            className={`mt-1 block w-full rounded-2xl text-left outline-none transition focus-visible:ring-4 focus-visible:ring-[#EAF8C8] ${
              isAnswerVisible ? "min-h-14 rounded-[1.25rem] bg-slate-950 p-4" : "min-h-8"
            }`}
          >
            {isAnswerVisible ? (
              <p className="text-sm leading-7 text-white">{card.answer}</p>
            ) : (
              <div className="flex min-h-10 items-center justify-center">
                <span className="inline-flex items-center gap-2 rounded-full text-sm text-slate-600">
                  <Eye className="size-4" />
                  Reveal answer
                </span>
              </div>
            )}
          </button>
        </div>
      </CardContent>

      <CardFooter className="flex flex-wrap gap-3 border-t border-slate-100 pt-5">
        <Button
          type="button"
          variant="default"
          onClick={onEdit}
          className="rounded-full"
        >
          <Pencil className="size-4" />
          Edit
        </Button>
        <Button
          type="button"
          variant="neutral"
          onClick={onDelete}
          className="rounded-full"
        >
          <Trash2 className="size-4" />
          Delete
        </Button>
      </CardFooter>
    </Card>
  )
}

export default FlashcardItem
