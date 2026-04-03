import { AlertTriangle } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

function DeleteFlashcardDialog({
  open,
  onOpenChange,
  flashcard,
  onConfirm,
  isDeleting = false,
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <Badge variant="outline" className="w-fit border-rose-200 bg-rose-50 text-rose-700">
            Delete Flashcard
          </Badge>
          <DialogTitle className="flex items-center gap-2">
            <AlertTriangle className="size-5 text-rose-600" />
            Confirm deletion
          </DialogTitle>
          <DialogDescription>
            This action removes the flashcard from your study set. Use confirmation here so the
            app feels safer and more polished without adding heavy complexity.
          </DialogDescription>
        </DialogHeader>

        <div className="px-6 pb-2 sm:px-8">
          <div className="rounded-[1.4rem] border border-stone-200 bg-stone-50/80 px-4 py-4">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-stone-500">
              Flashcard to delete
            </p>
            <p className="mt-3 text-base font-semibold leading-7 text-stone-900">
              {flashcard?.question || "Selected flashcard"}
            </p>
          </div>
        </div>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isDeleting}
          >
            Cancel
          </Button>
          <Button type="button" variant="destructive" onClick={onConfirm} disabled={isDeleting}>
            {isDeleting ? "Deleting..." : "Delete Flashcard"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default DeleteFlashcardDialog
