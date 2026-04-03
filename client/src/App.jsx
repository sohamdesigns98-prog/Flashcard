import { useEffect, useMemo, useRef, useState } from "react"
import { Grid3X3, Search } from "lucide-react"

import FlashcardGridSkeleton from "@/components/feedback/FlashcardGridSkeleton"
import StatusBanner from "@/components/feedback/StatusBanner"
import DeleteFlashcardDialog from "@/components/flashcard/DeleteFlashcardDialog"
import FlashcardFormDialog from "@/components/flashcard/FlashcardFormDialog"
import FlashcardFilters from "@/components/flashcard/FlashcardFilters"
import FlashcardGrid from "@/components/flashcard/FlashcardGrid"
import AppHeader from "@/components/layout/AppHeader"
import AppShell from "@/components/layout/AppShell"
import SectionHeading from "@/components/layout/SectionHeading"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  createFlashcard as createFlashcardRequest,
  deleteFlashcard as deleteFlashcardRequest,
  getFlashcards,
  updateFlashcard as updateFlashcardRequest,
} from "@/services/flashcardService"

const defaultFormValues = {
  question: "",
  answer: "",
  category: "Frontend",
  difficulty: "Medium",
}

function App() {
  const librarySectionRef = useRef(null)
  const [flashcards, setFlashcards] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [dialogMode, setDialogMode] = useState("create")
  const [editingCard, setEditingCard] = useState(null)
  const [flashcardToDelete, setFlashcardToDelete] = useState(null)
  const [feedback, setFeedback] = useState(null)
  const [loadErrorMessage, setLoadErrorMessage] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedDifficulty, setSelectedDifficulty] = useState("All")

  useEffect(() => {
    async function loadFlashcards() {
      setIsLoading(true)
      setLoadErrorMessage("")

      try {
        const data = await getFlashcards()
        setFlashcards(data)
      } catch (error) {
        setLoadErrorMessage(
          error.message ||
            "Make sure the backend server is running and the MongoDB connection is working."
        )
        setFeedback({
          type: "error",
          title: "Could not load flashcards",
          message:
            error.message ||
            "Make sure the backend server is running and the MongoDB connection is working.",
        })
      } finally {
        setIsLoading(false)
      }
    }

    loadFlashcards()
  }, [])

  useEffect(() => {
    if (!feedback) {
      return undefined
    }

    const timer = window.setTimeout(() => {
      setFeedback(null)
    }, 2800)

    return () => window.clearTimeout(timer)
  }, [feedback])

  const categoryOptions = useMemo(
    () => ["All", ...new Set(flashcards.map((card) => card.category))],
    [flashcards]
  )

  const filteredFlashcards = useMemo(() => {
    return flashcards.filter((card) => {
      const matchesSearch = card.question
        .toLowerCase()
        .includes(searchTerm.trim().toLowerCase())

      const matchesCategory =
        selectedCategory === "All" || card.category === selectedCategory

      const matchesDifficulty =
        selectedDifficulty === "All" || card.difficulty === selectedDifficulty

      return matchesSearch && matchesCategory && matchesDifficulty
    })
  }, [flashcards, searchTerm, selectedCategory, selectedDifficulty])

  const hasActiveFilters =
    searchTerm.trim().length > 0 ||
    selectedCategory !== "All" ||
    selectedDifficulty !== "All"

  function openCreateDialog() {
    setDialogMode("create")
    setEditingCard(null)
    setIsDialogOpen(true)
  }

  function handleEditCard(card) {
    setDialogMode("edit")
    setEditingCard(card)
    setIsDialogOpen(true)
  }

  function clearFilters() {
    setSearchTerm("")
    setSelectedCategory("All")
    setSelectedDifficulty("All")
  }

  function scrollToLibrary() {
    librarySectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }

  function handleRequestDelete(cardId) {
    const cardToDelete = flashcards.find((card) => card.id === cardId)

    if (!cardToDelete) {
      setFeedback({
        type: "error",
        title: "Delete failed",
        message: "That flashcard could not be found in the current list.",
      })
      return
    }

    setFlashcardToDelete(cardToDelete)
  }

  async function handleConfirmDelete() {
    if (!flashcardToDelete) {
      return
    }

    try {
      setIsDeleting(true)
      await deleteFlashcardRequest(flashcardToDelete.id)
      setFlashcards((currentCards) =>
        currentCards.filter((card) => card.id !== flashcardToDelete.id)
      )
      setFeedback({
        type: "success",
        title: "Flashcard deleted",
        message: `"${flashcardToDelete.question}" was removed successfully.`,
      })
      setFlashcardToDelete(null)
    } catch (error) {
      setFeedback({
        type: "error",
        title: "Delete failed",
        message: error.message || "The flashcard could not be deleted.",
      })
    } finally {
      setIsDeleting(false)
    }
  }

  async function handleDialogSubmit(formValues) {
    try {
      setIsSubmitting(true)

      if (dialogMode === "edit" && editingCard) {
        const updatedFlashcard = await updateFlashcardRequest(editingCard.id, formValues)

        setFlashcards((currentCards) =>
          currentCards.map((card) =>
            card.id === editingCard.id ? updatedFlashcard : card
          )
        )

        setFeedback({
          type: "success",
          title: "Flashcard updated",
          message: `"${updatedFlashcard.question}" was updated successfully.`,
        })
      } else {
        const newFlashcard = await createFlashcardRequest(formValues)

        setFlashcards((currentCards) => [newFlashcard, ...currentCards])
        setFeedback({
          type: "success",
          title: "Flashcard added",
          message: `"${newFlashcard.question}" was added to your study set.`,
        })
      }

      setIsDialogOpen(false)
      setEditingCard(null)
    } catch (error) {
      setFeedback({
        type: "error",
        title: dialogMode === "edit" ? "Update failed" : "Create failed",
        message: error.message || "The flashcard could not be saved.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AppShell>
      <AppHeader />

      {feedback ? (
        <StatusBanner
          type={feedback.type}
          title={feedback.title}
          message={feedback.message}
          onDismiss={() => setFeedback(null)}
        />
      ) : null}

      {isDialogOpen ? (
        <FlashcardFormDialog
          open={isDialogOpen}
          onOpenChange={setIsDialogOpen}
          mode={dialogMode}
          initialValues={
            editingCard
              ? {
                  question: editingCard.question,
                  answer: editingCard.answer,
                  category: editingCard.category,
                  difficulty: editingCard.difficulty,
                }
              : defaultFormValues
          }
          onSubmit={handleDialogSubmit}
          isSubmitting={isSubmitting}
        />
      ) : null}

      <DeleteFlashcardDialog
        open={Boolean(flashcardToDelete)}
        onOpenChange={(open) => {
          if (!open) {
            setFlashcardToDelete(null)
          }
        }}
        flashcard={flashcardToDelete}
        onConfirm={handleConfirmDelete}
        isDeleting={isDeleting}
      />

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="relative flex h-full overflow-hidden rounded-[2rem] border border-stone-200 bg-[radial-gradient(circle_at_top_left,_rgba(199,244,100,0.16),_transparent_38%),linear-gradient(135deg,_#ffffff_0%,_#fafbf7_55%,_#f4f5f0_100%)] p-6 shadow-[0_20px_40px_-32px_rgba(28,25,23,0.14)] sm:p-8">
          <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-[#EAF8C8]/60 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 h-32 w-32 rounded-full bg-stone-200/45 blur-3xl" />

          <div className="relative flex h-full max-w-2xl flex-col justify-between space-y-5">
            <Badge
              variant="outline"
              className="border-stone-200 bg-white/80 px-3 py-1 text-stone-700"
            >
              Learn In Small Wins
            </Badge>

            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-stone-700">
                RecallDeck
              </p>
              <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                Tiny cards, big aha moments.
              </h1>
              <p className="max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
                Save bite-sized prompts, flip for the answer, and keep your favorite facts easy to
                revisit whenever curiosity strikes.
              </p>
            </div>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
              <Button
                onClick={scrollToLibrary}
                className="w-full rounded-full px-5 sm:w-auto"
              >
                <Search className="size-4" />
                Explore Cards
              </Button>
            </div>
          </div>
        </div>

        <FlashcardFilters
          searchTerm={searchTerm}
          selectedCategory={selectedCategory}
          selectedDifficulty={selectedDifficulty}
          categoryOptions={categoryOptions}
          hasActiveFilters={hasActiveFilters}
          onSearchChange={setSearchTerm}
          onCategoryChange={setSelectedCategory}
          onDifficultyChange={setSelectedDifficulty}
          onAddFlashcard={openCreateDialog}
          onClearFilters={clearFilters}
        />
      </section>

      <section ref={librarySectionRef} className="space-y-6">
        <SectionHeading
          eyebrow="Your Deck"
          title="Pick a card and get going"
          description="Search, sort, and keep your best little facts close. The setup stays simple so it is easy to jump in, tweak a card, and keep moving."
          action={
            <Button variant="outline" className="rounded-full">
              <Grid3X3 className="size-4" />
              Grid View
            </Button>
          }
        />

        <div>
          <Card className="rounded-[1.75rem] border border-slate-200/80 bg-white/90 shadow-sm">
            <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <Badge variant="outline" className="border-stone-200 bg-stone-50 text-stone-700">
                  Card Library
                </Badge>
                <CardTitle className="mt-3 text-xl font-semibold text-slate-950">
                  Your current deck
                </CardTitle>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                  Fresh cards land here, ready to flip, edit, or clear out when your deck needs a
                  quick refresh.
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-500">
                {isLoading
                  ? "Loading flashcards from the database..."
                  : `${filteredFlashcards.length} of ${flashcards.length} cards shown`}
              </div>
            </CardHeader>

            <CardContent>
              {isLoading ? (
                <div className="space-y-4">
                  <div className="rounded-[1.4rem] border border-stone-200 bg-stone-50/80 px-4 py-3 text-sm leading-6 text-stone-600">
                    Loading your flashcards. This gives the app a smoother transition while the
                    backend responds.
                  </div>
                  <FlashcardGridSkeleton />
                </div>
              ) : (
                <FlashcardGrid
                  flashcards={filteredFlashcards}
                  onEditCard={handleEditCard}
                  onDeleteCard={handleRequestDelete}
                  onCreateCard={openCreateDialog}
                  loadError={loadErrorMessage}
                />
              )}
            </CardContent>
          </Card>
        </div>
      </section>
    </AppShell>
  )
}

export default App
