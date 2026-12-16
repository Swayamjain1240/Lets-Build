export default function ProfileDetailSkeleton() {
  return (
    <div className="developer-profile-page mx-auto max-w-6xl animate-pulse space-y-6">
      <div className="space-y-3">
        <div className="h-4 w-36 rounded bg-surface-soft" />
        <div className="h-8 w-64 max-w-full rounded-lg bg-surface-soft" />
        <div className="h-4 w-80 max-w-full rounded bg-surface-soft" />
      </div>

      <section className="overflow-hidden rounded-[28px] border border-border bg-surface">
        <div className="h-1 bg-surface-soft" />

        <div className="flex flex-col gap-6 p-5 sm:flex-row sm:items-start sm:p-8">
          <div className="mx-auto h-32 w-32 shrink-0 rounded-[22px] bg-surface-soft sm:mx-0" />

          <div className="flex-1 space-y-4 text-center sm:text-left">
            <div className="mx-auto h-5 w-32 rounded-full bg-surface-soft sm:mx-0" />
            <div className="mx-auto h-9 w-64 max-w-full rounded-lg bg-surface-soft sm:mx-0" />

            <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
              <div className="h-7 w-24 rounded-full bg-surface-soft" />
              <div className="h-7 w-28 rounded-full bg-surface-soft" />
            </div>

            <div className="mx-auto h-4 w-44 rounded bg-surface-soft sm:mx-0" />

            <div className="flex flex-wrap justify-center gap-2 pt-2 sm:justify-start">
              <div className="h-10 w-24 rounded-xl bg-surface-soft" />
              <div className="h-10 w-24 rounded-xl bg-surface-soft" />
            </div>
          </div>
        </div>
      </section>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.55fr)_minmax(280px,0.75fr)]">
        <div className="space-y-5">
          <SkeletonCard rows={3} />
          <SkeletonCard rows={4} />
        </div>

        <div className="space-y-5">
          <SkeletonCard rows={3} />
          <SkeletonCard rows={2} />
        </div>
      </div>
    </div>
  );
}

function SkeletonCard({ rows = 3 }) {
  return (
    <section className="rounded-2xl border border-border bg-surface p-5 sm:p-7">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl bg-surface-soft" />

        <div className="space-y-2">
          <div className="h-2.5 w-28 rounded bg-surface-soft" />
          <div className="h-4 w-36 rounded bg-surface-soft" />
        </div>
      </div>

      <div className="mt-6 space-y-3">
        {Array.from({ length: rows }, (_, index) => (
          <div
            key={index}
            className="h-3 rounded bg-surface-soft"
            style={{
              width: `${100 - index * 9}%`,
            }}
          />
        ))}
      </div>
    </section>
  );
}
