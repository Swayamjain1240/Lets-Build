export default function RequestSkeleton({ cards = 4 }) {
  const count = Math.min(Math.max(cards, 1), 8);

  return (
    <div
      role="status"
      aria-label="Loading requests"
      className="grid gap-4 lg:grid-cols-2"
    >
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse overflow-hidden rounded-2xl border border-border bg-surface motion-reduce:animate-none"
        >
          <div className="flex items-center gap-3 p-5 sm:p-6">
            <div className="h-16 w-16 shrink-0 rounded-full bg-surface-soft" />

            <div className="min-w-0 flex-1 space-y-3">
              <div className="h-4 w-32 rounded bg-surface-soft" />

              <div className="h-3 w-40 rounded bg-surface-soft" />
            </div>

            <div className="h-6 w-16 shrink-0 rounded-full bg-surface-soft" />
          </div>

          <div className="mx-5 flex items-center gap-3 rounded-xl border border-border-soft p-3 sm:mx-6">
            <div className="h-9 w-9 rounded-lg bg-surface-soft" />

            <div className="flex-1 space-y-2">
              <div className="h-2.5 w-24 rounded bg-surface-soft" />
              <div className="h-3.5 w-36 rounded bg-surface-soft" />
            </div>
          </div>

          <div className="space-y-3 px-5 pb-5 pt-5 sm:px-6 sm:pb-6">
            <div className="h-3 w-20 rounded bg-surface-soft" />

            <div className="h-14 rounded-xl bg-surface-soft" />
          </div>

          <div className="flex items-center justify-between border-t border-border-soft px-5 py-4 sm:px-6">
            <div className="h-3 w-24 rounded bg-surface-soft" />
            <div className="h-3 w-20 rounded bg-surface-soft" />
          </div>
        </div>
      ))}

      <span className="sr-only">Loading collaboration requests...</span>
    </div>
  );
}
