import FlashcardItem from "@/components/flashcard/FlashcardItem"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

function FlashcardGrid({ flashcards, onEditCard, onDeleteCard, onCreateCard, loadError }) {
  if (!flashcards.length) {
    return (
      <Card className="rounded-[1.75rem] border border-slate-200/80 bg-white/90 shadow-sm">
        <CardHeader className="space-y-3">
          <Badge
            variant="outline"
            className={`w-fit ${
              loadError
                ? "border-rose-200 bg-rose-50 text-rose-700"
                : "border-amber-200 bg-amber-50 text-amber-800"
            }`}
          >
            {loadError ? "Load error" : "Empty state"}
          </Badge>
          <CardTitle className="text-xl font-semibold text-slate-950">
            {loadError ? "We could not load your cards" : "No flashcards yet"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-[1.5rem] border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center">
            <p className="text-base font-medium text-slate-800">
              {loadError
                ? "Check that the backend server and database are both running."
                : "Your flashcard grid is ready for data."}
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              {loadError
                ? "Once the API is back, refresh the page and your deck will pop back in."
                : "Add your first flashcard to start building a study set. A guided empty state makes the app feel more complete."}
            </p>
            {!loadError && onCreateCard ? (
              <div className="mt-5">
                <Button type="button" onClick={onCreateCard}>
                  Add your first flashcard
                </Button>
              </div>
            ) : null}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {flashcards.map((flashcard) => (
        <FlashcardItem
          key={flashcard.id}
          card={flashcard}
          onEdit={() => onEditCard(flashcard)}
          onDelete={() => onDeleteCard(flashcard.id)}
        />
      ))}
    </div>
  )
}

export default FlashcardGrid
