import { useState } from "react"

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

const defaultFormValues = {
  question: "",
  answer: "",
  category: "Frontend",
  difficulty: "Medium",
}

function FlashcardFormDialog({
  open,
  onOpenChange,
  mode,
  initialValues,
  onSubmit,
  isSubmitting = false,
}) {
  const [formValues, setFormValues] = useState(initialValues ?? defaultFormValues)
  const [errors, setErrors] = useState({})

  function handleChange(event) {
    const { name, value } = event.target

    setFormValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }))

    setErrors((currentErrors) => ({
      ...currentErrors,
      [name]: "",
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    const nextErrors = {}

    if (!formValues.question.trim()) {
      nextErrors.question = "Question is required."
    }

    if (!formValues.answer.trim()) {
      nextErrors.answer = "Answer is required."
    }

    if (!formValues.category.trim()) {
      nextErrors.category = "Category is required."
    }

    if (!formValues.difficulty.trim()) {
      nextErrors.difficulty = "Difficulty is required."
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    onSubmit({
      ...formValues,
      question: formValues.question.trim(),
      answer: formValues.answer.trim(),
      category: formValues.category.trim(),
    })
  }

  const isEditMode = mode === "edit"

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <Badge
            variant="outline"
            className="w-fit border-stone-200 bg-stone-50 text-stone-700"
          >
            {isEditMode ? "Edit Flashcard" : "Add Flashcard"}
          </Badge>
          <DialogTitle>
            {isEditMode ? "Update your flashcard" : "Create a new flashcard"}
          </DialogTitle>
          <DialogDescription>
            One form handles both create and edit mode, which keeps the frontend simpler and makes
            later backend integration easier.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5 px-6 py-6 sm:px-8">
          <label className="block space-y-2">
            <span className="text-sm font-medium text-slate-700">Question</span>
            <textarea
              name="question"
              rows="3"
              value={formValues.question}
              onChange={handleChange}
              disabled={isSubmitting}
              placeholder="Enter the flashcard question"
              className="w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-900 outline-none transition focus:border-[#C7F464] focus:bg-white focus:ring-4 focus:ring-[#EAF8C8]"
            />
            {errors.question ? (
              <p className="text-sm font-medium text-rose-600">{errors.question}</p>
            ) : null}
          </label>

          <label className="block space-y-2">
            <span className="text-sm font-medium text-slate-700">Answer</span>
            <textarea
              name="answer"
              rows="4"
              value={formValues.answer}
              onChange={handleChange}
              disabled={isSubmitting}
              placeholder="Enter the flashcard answer"
              className="w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-900 outline-none transition focus:border-[#C7F464] focus:bg-white focus:ring-4 focus:ring-[#EAF8C8]"
            />
            {errors.answer ? (
              <p className="text-sm font-medium text-rose-600">{errors.answer}</p>
            ) : null}
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block space-y-2">
              <span className="text-sm font-medium text-slate-700">Category</span>
              <input
                type="text"
                name="category"
                value={formValues.category}
                onChange={handleChange}
                disabled={isSubmitting}
                placeholder="Frontend"
                className="h-11 w-full rounded-2xl border border-stone-200 bg-white px-4 text-sm text-stone-900 outline-none transition focus:border-[#C7F464] focus:bg-white focus:ring-4 focus:ring-[#EAF8C8]"
              />
              {errors.category ? (
                <p className="text-sm font-medium text-rose-600">{errors.category}</p>
              ) : null}
            </label>

            <label className="block space-y-2">
              <span className="text-sm font-medium text-slate-700">Difficulty</span>
              <select
                name="difficulty"
                value={formValues.difficulty}
                onChange={handleChange}
                disabled={isSubmitting}
                className="h-11 w-full rounded-2xl border border-stone-200 bg-white px-4 text-sm text-stone-900 outline-none transition focus:border-[#C7F464] focus:bg-white focus:ring-4 focus:ring-[#EAF8C8]"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
              {errors.difficulty ? (
                <p className="text-sm font-medium text-rose-600">{errors.difficulty}</p>
              ) : null}
            </label>
          </div>

          <DialogFooter className="px-0 pb-0">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
              className="rounded-full"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="rounded-full px-5"
            >
              {isSubmitting
                ? isEditMode
                  ? "Saving..."
                  : "Adding..."
                : isEditMode
                  ? "Save Changes"
                  : "Add Flashcard"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default FlashcardFormDialog
