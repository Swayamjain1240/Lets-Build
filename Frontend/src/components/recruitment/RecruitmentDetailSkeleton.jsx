export default function RecruitmentDetailSkeleton() {
  return (
    <div className="animate-pulse space-y-6 motion-reduce:animate-none">
      <section className="rounded-3xl border border-border bg-surface p-6 sm:p-8">
        <div className="h-4 w-36 rounded-full bg-surface-soft" />

        <div className="mt-9 flex flex-wrap gap-2">
          <div className="h-6 w-40 rounded-full bg-surface-soft" />
          <div className="h-6 w-20 rounded-full bg-surface-soft" />
        </div>

        <div className="mt-5 h-10 w-3/4 rounded-xl bg-surface-soft" />
        <div className="mt-4 h-4 w-full max-w-2xl rounded bg-surface-soft" />
        <div className="mt-2 h-4 w-2/3 max-w-xl rounded bg-surface-soft" />

        <div className="mt-8 flex flex-wrap gap-2">
          <div className="h-10 w-28 rounded-xl bg-surface-soft" />
          <div className="h-10 w-40 rounded-xl bg-surface-soft" />
        </div>
      </section>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(290px,0.85fr)]">
        <div className="space-y-5">
          <SkeletonSection />
          <SkeletonSection />
          <SkeletonSection />
        </div>

        <div className="space-y-4">
          <section className="rounded-3xl border border-border bg-surface p-6">
            <div className="h-5 w-40 rounded bg-surface-soft" />
            <div className="mt-5 h-4 w-full rounded bg-surface-soft" />
            <div className="mt-2 h-4 w-5/6 rounded bg-surface-soft" />
            <div className="mt-7 h-11 w-full rounded-xl bg-surface-soft" />
          </section>
        </div>
      </div>
    </div>
  );
}

function SkeletonSection() {
  return (
    <section className="rounded-3xl border border-border bg-surface p-6 sm:p-7">
      <div className="flex items-center gap-4">
        <div className="h-11 w-11 rounded-2xl bg-surface-soft" />

        <div className="flex-1">
          <div className="h-3 w-28 rounded bg-surface-soft" />
          <div className="mt-2 h-5 w-44 rounded bg-surface-soft" />
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <div className="h-3 w-full rounded bg-surface-soft" />
        <div className="h-3 w-11/12 rounded bg-surface-soft" />
        <div className="h-3 w-4/5 rounded bg-surface-soft" />
      </div>
    </section>
  );
}
