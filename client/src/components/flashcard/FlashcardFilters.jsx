import { Plus, Search, SlidersHorizontal } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select } from "@/components/ui/select"

function FlashcardFilters({
  searchTerm,
  selectedCategory,
  selectedDifficulty,
  categoryOptions,
  hasActiveFilters,
  onSearchChange,
  onCategoryChange,
  onDifficultyChange,
  onAddFlashcard,
  onClearFilters,
}) {
  return (
    <Card className="h-full rounded-[2rem] border border-stone-200 bg-white shadow-[0_20px_40px_-32px_rgba(28,25,23,0.16)]">
      <CardHeader className="space-y-4">
        <CardTitle className="text-xl font-semibold text-stone-950">
          What do you want to explore today?
        </CardTitle>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col space-y-4">
        <div className="rounded-[1.55rem] border border-stone-200 bg-stone-50/70 p-4">
          <label className="block space-y-2">
            <span className="flex items-center gap-2 text-sm font-medium text-stone-700">
              <Search className="size-4" />
              Search by question
            </span>
            <Input
              value={searchTerm}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Type a keyword..."
            />
          </label>
        </div>

        <div className="rounded-[1.55rem] border border-stone-200 bg-stone-50/70 p-4">
          <div className="flex items-center gap-2 text-sm font-medium text-stone-700">
            <SlidersHorizontal className="size-4" />
            Filter
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="block space-y-2">
              <span className="text-sm font-medium text-stone-700">Topic</span>
              <Select
                value={selectedCategory}
                onChange={(event) => onCategoryChange(event.target.value)}
              >
                {categoryOptions.map((category) => (
                  <option key={category} value={category}>
                    {category === "All" ? "All topics" : category}
                  </option>
                ))}
              </Select>
            </label>

            <label className="block space-y-2">
              <span className="text-sm font-medium text-stone-700">Level</span>
              <Select
                value={selectedDifficulty}
                onChange={(event) => onDifficultyChange(event.target.value)}
              >
                <option value="All">Any level</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </Select>
            </label>
          </div>
        </div>

        <Button onClick={onAddFlashcard} className="mt-auto h-11 w-full">
          <Plus className="size-4" />
          Add Flashcard
        </Button>

        {hasActiveFilters ? (
          <Button type="button" variant="outline" onClick={onClearFilters} className="h-11 w-full">
            Clear filters
          </Button>
        ) : null}
      </CardContent>
    </Card>
  )
}

export default FlashcardFilters
