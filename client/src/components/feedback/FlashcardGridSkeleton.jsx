function FlashcardGridSkeleton() {
  return (
    <div
      aria-label="Loading flashcards"
      className="grid gap-5 md:grid-cols-2 2xl:grid-cols-3"
    >
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-[2rem] border border-stone-200 bg-white p-6 shadow-[0_20px_38px_-30px_rgba(28,25,23,0.12)]"
        >
          <div className="flex animate-pulse flex-col gap-4">
            <div className="flex gap-2">
              <div className="h-6 w-20 rounded-full bg-stone-200" />
              <div className="h-6 w-16 rounded-full bg-stone-200" />
            </div>
            <div className="h-8 w-4/5 rounded-2xl bg-stone-200" />
            <div className="rounded-[1.5rem] border border-stone-200 bg-white/60 p-4">
              <div className="h-4 w-20 rounded-full bg-stone-200" />
              <div className="mt-4 h-4 w-full rounded-full bg-stone-100" />
              <div className="mt-2 h-4 w-5/6 rounded-full bg-stone-100" />
              <div className="mt-2 h-4 w-2/3 rounded-full bg-stone-100" />
            </div>
            <div className="flex gap-3 border-t border-stone-200/70 pt-4">
              <div className="h-10 flex-1 rounded-full bg-stone-200" />
              <div className="h-10 flex-1 rounded-full bg-stone-100" />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default FlashcardGridSkeleton
