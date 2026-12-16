export default function ProjectDetailSkeleton() {
  return (
    <div className="mx-auto max-w-7xl animate-pulse space-y-6">
      <div className="flex items-center justify-between">
        <div className="h-4 w-28 rounded bg-surface-soft" />
        <div className="h-7 w-32 rounded-full bg-surface-soft" />
      </div>

      <section className="overflow-hidden rounded-[28px] border border-border bg-surface">
        <div className="h-1 bg-surface-soft" />

        <div className="p-5 sm:p-7 lg:p-8">
          <div className="flex flex-wrap gap-2">
            <div className="h-7 w-32 rounded-full bg-surface-soft" />
            <div className="h-7 w-24 rounded-full bg-surface-soft" />
            <div className="h-7 w-20 rounded-full bg-surface-soft" />
          </div>

          <div className="mt-7 h-3 w-44 rounded bg-surface-soft" />
          <div className="mt-3 h-10 w-3/4 max-w-2xl rounded-lg bg-surface-soft" />

          <div className="mt-6 flex flex-wrap gap-4">
            <div className="h-10 w-40 rounded-xl bg-surface-soft" />
            <div className="h-10 w-36 rounded-xl bg-surface-soft" />
          </div>
        </div>
      </section>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.45fr)_minmax(300px,0.85fr)]">
        <div className="space-y-5">
          <SkeletonCard rows={5} />
          <SkeletonCard rows={3} />
        </div>

        <div className="space-y-3 rounded-2xl border border-border bg-surface p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-surface-soft" />
            <div className="space-y-2">
              <div className="h-2.5 w-28 rounded bg-surface-soft" />
              <div className="h-4 w-36 rounded bg-surface-soft" />
            </div>
          </div>

          <div className="mt-5 space-y-3">
            <MemberSkeleton />
            <MemberSkeleton />
            <MemberSkeleton />
          </div>
        </div>
      </div>
    </div>
  );
}

function SkeletonCard({ rows = 4 }) {
  return (
    <section className="rounded-2xl border border-border bg-surface p-5 sm:p-7">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl bg-surface-soft" />

        <div className="space-y-2">
          <div className="h-2.5 w-28 rounded bg-surface-soft" />
          <div className="h-4 w-40 rounded bg-surface-soft" />
        </div>
      </div>

      <div className="mt-6 space-y-3">
        {Array.from({ length: rows }, (_, index) => (
          <div
            key={index}
            className="h-3 rounded bg-surface-soft"
            style={{
              width: `${100 - index * 8}%`,
            }}
          />
        ))}
      </div>
    </section>
  );
}

function MemberSkeleton() {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-border-soft bg-background/40 p-3">
      <div className="h-11 w-11 shrink-0 rounded-full bg-surface-soft" />

      <div className="flex-1 space-y-2">
        <div className="h-3 w-28 rounded bg-surface-soft" />
        <div className="h-2.5 w-20 rounded bg-surface-soft" />
      </div>

      <div className="h-8 w-16 rounded-lg bg-surface-soft" />
    </div>
  );
}
