import { Quote, UserRound } from "lucide-react";

export default function ProfileAbout({ bio, variant = "default" }) {
  const featured = variant === "developer";

  return (
    <section
      className={`relative overflow-hidden rounded-2xl border border-border bg-surface ${
        featured ? "p-5 shadow-lg shadow-black/[0.04] sm:p-7" : "p-6"
      }`}
    >
      {featured && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-16 h-36 w-36 rounded-full bg-brand-500/[0.07] blur-[45px]"
        />
      )}

      <div className="relative">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-500/20 bg-brand-500/10 text-brand-400">
            <UserRound size={19} />
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-brand-400">
              Developer introduction
            </p>

            <h2 className="mt-0.5 text-base font-bold text-heading">About</h2>
          </div>
        </div>

        {bio ? (
          <div className="relative mt-6">
            {featured && (
              <Quote
                size={23}
                className="absolute -left-1 -top-2 text-brand-400/35"
              />
            )}

            <p
              className={`whitespace-pre-line break-words text-sm leading-7 text-muted ${
                featured ? "pl-7 sm:text-[15px]" : ""
              }`}
            >
              {bio}
            </p>
          </div>
        ) : (
          <div className="mt-5 rounded-xl border border-dashed border-border-soft bg-background/45 px-4 py-5">
            <p className="text-sm font-medium text-heading">
              No introduction yet
            </p>

            <p className="mt-1 text-xs leading-5 text-muted">
              This developer hasn't added an introduction to their profile.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
