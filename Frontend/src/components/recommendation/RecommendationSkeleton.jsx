export default function RecommendationSkeleton({ cards = 3 }) {
  const count = Math.min(Math.max(cards, 1), 6);

  return (
    <div
      role="status"
      aria-label="Finding recommendations"
      className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
    >
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          aria-hidden="true"
          className="animate-pulse rounded-2xl border border-border bg-surface p-5 motion-reduce:animate-none"
        >
          <div className="flex items-start gap-3">
            <div className="h-11 w-11 shrink-0 rounded-xl bg-surface-soft" />

            <div className="min-w-0 flex-1 space-y-3 pt-1">
              <div className="h-4 w-3/4 rounded bg-surface-soft" />
              <div className="h-3 w-1/2 rounded bg-surface-soft" />
            </div>

            <div className="h-12 w-12 shrink-0 rounded-full bg-surface-soft" />
          </div>

          <div className="mt-6 space-y-3">
            <div className="h-3 w-full rounded bg-surface-soft" />
            <div className="h-3 w-5/6 rounded bg-surface-soft" />
            <div className="h-3 w-2/3 rounded bg-surface-soft" />
          </div>

          <div className="mt-6 flex gap-2">
            <div className="h-7 w-16 rounded-lg bg-surface-soft" />
            <div className="h-7 w-20 rounded-lg bg-surface-soft" />
            <div className="h-7 w-14 rounded-lg bg-surface-soft" />
          </div>

          <div className="mt-6 border-t border-border-soft pt-4">
            <div className="h-4 w-1/2 rounded bg-surface-soft" />
          </div>
        </div>
      ))}

      <span className="sr-only">Finding recommendations...</span>
    </div>
  );
}
