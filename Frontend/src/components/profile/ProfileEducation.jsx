import { CalendarDays, GraduationCap, Landmark } from "lucide-react";

export default function ProfileEducation({ college, variant = "default" }) {
  const featured = variant === "developer";

  const hasCollege = college?.name || college?.branch || college?.passingYear;

  return (
    <section
      className={`relative overflow-hidden rounded-2xl border border-border bg-surface ${
        featured ? "p-5 shadow-lg shadow-black/[0.04] sm:p-6" : "p-6"
      }`}
    >
      {featured && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-cyan-400/[0.07] blur-[45px]"
        />
      )}

      <div className="relative">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/15 bg-cyan-400/10 text-cyan-400">
            <GraduationCap size={20} />
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-cyan-400">
              Academic background
            </p>

            <h2 className="mt-0.5 text-base font-bold text-heading">
              Education
            </h2>
          </div>
        </div>

        {!hasCollege ? (
          <div className="mt-5 rounded-xl border border-dashed border-border-soft bg-background/45 px-4 py-5">
            <p className="text-sm font-medium text-heading">
              Education details not available
            </p>

            <p className="mt-1 text-xs leading-5 text-muted">
              This developer hasn't added academic details yet.
            </p>
          </div>
        ) : (
          <div className="relative mt-6 space-y-5">
            <div className="absolute bottom-2 left-[15px] top-3 w-px bg-gradient-to-b from-cyan-400/50 via-brand-500/25 to-transparent" />

            {college?.name && (
              <div className="relative flex gap-3">
                <div className="z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-400/20 bg-surface text-cyan-400">
                  <Landmark size={15} />
                </div>

                <div className="min-w-0 pt-0.5">
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-muted">
                    College / University
                  </p>

                  <p className="mt-1 break-words text-sm font-semibold leading-6 text-heading">
                    {college.name}
                  </p>
                </div>
              </div>
            )}

            {college?.branch && (
              <div className="relative flex gap-3">
                <div className="z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-brand-500/20 bg-surface text-brand-400">
                  <GraduationCap size={15} />
                </div>

                <div className="min-w-0 pt-0.5">
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-muted">
                    Branch / Department
                  </p>

                  <p className="mt-1 break-words text-sm font-medium leading-6 text-body">
                    {college.branch}
                  </p>
                </div>
              </div>
            )}

            {college?.passingYear && (
              <div className="relative flex gap-3">
                <div className="z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-violet-400/20 bg-surface text-violet-400">
                  <CalendarDays size={15} />
                </div>

                <div className="min-w-0 pt-0.5">
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-muted">
                    Passing year
                  </p>

                  <p className="mt-1 text-sm font-semibold text-heading">
                    {college.passingYear}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
