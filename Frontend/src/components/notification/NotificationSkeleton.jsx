export default function NotificationSkeleton({ items = 6 }) {
  const count = Math.min(Math.max(items, 1), 10);

  return (
    <div role="status" aria-label="Loading notifications" className="space-y-3">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse overflow-hidden rounded-2xl border border-border bg-surface motion-reduce:animate-none"
        >
          <div className="flex items-start gap-3 p-4 sm:gap-4 sm:p-5">
            <div className="h-11 w-11 shrink-0 rounded-full bg-surface-soft sm:h-12 sm:w-12" />

            <div className="min-w-0 flex-1">
              <div className="h-5 w-32 rounded-full bg-surface-soft" />

              <div className="mt-4 h-3 w-4/5 rounded bg-surface-soft" />
              <div className="mt-2 h-3 w-2/3 rounded bg-surface-soft" />

              <div className="mt-4 h-7 w-40 max-w-full rounded-lg bg-surface-soft" />

              <div className="mt-4 h-3 w-28 rounded bg-surface-soft" />
            </div>

            <div className="h-2 w-2 shrink-0 rounded-full bg-surface-soft" />
          </div>

          <div className="flex justify-end border-t border-border-soft px-4 py-3 sm:px-5">
            <div className="h-8 w-28 rounded-lg bg-surface-soft" />
          </div>
        </div>
      ))}

      <span className="sr-only">Loading notifications...</span>
    </div>
  );
}
