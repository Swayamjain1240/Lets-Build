import {
  CheckCircle2,
  Clock3,
  Send,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export default function RecruitmentInterestPanel({
  recruitment,
  isOwner,
  requestSent,
  onRequest,
}) {
  const isOpen = Boolean(recruitment?.isOpen);

  return (
    <aside className="relative isolate overflow-hidden rounded-3xl border border-border bg-surface p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-20 -z-10 h-48 w-48 rounded-full bg-brand-500/10 blur-3xl"
      />

      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-brand-500/20 bg-brand-500/10 text-brand-400">
          <Sparkles size={20} />
        </div>

        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-400">
            Your next step
          </p>

          <h2 className="mt-1 text-lg font-semibold leading-snug text-heading">
            {isOwner ? "Your opportunity" : "Interested in joining?"}
          </h2>
        </div>
      </div>

      {isOwner ? (
        <div className="mt-6 rounded-2xl border border-brand-500/15 bg-brand-500/5 p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-heading">
            <ShieldCheck size={17} className="text-brand-400" />
            You're the project owner
          </div>

          <p className="mt-2 text-sm leading-6 text-muted">
            This recruitment is connected to your project. You can manage its
            details and availability using the controls above.
          </p>
        </div>
      ) : !isOpen ? (
        <div className="mt-6 rounded-2xl border border-border bg-background/60 p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-heading">
            <Clock3 size={17} className="text-muted" />
            Recruitment is closed
          </div>

          <p className="mt-2 text-sm leading-6 text-muted">
            This opportunity is not currently accepting new join requests.
          </p>
        </div>
      ) : requestSent ? (
        <div className="mt-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-heading">
            <CheckCircle2 size={18} className="text-emerald-400" />
            Request sent successfully
          </div>

          <p className="mt-2 text-sm leading-6 text-muted">
            The project owner can now review your request. You can follow its
            progress from your Requests page.
          </p>
        </div>
      ) : (
        <>
          <p className="mt-5 text-sm leading-6 text-muted">
            Think your skills are a good match? Send the project owner a join
            request and explain how you could contribute.
          </p>

          <button
            type="button"
            onClick={onRequest}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-brand-500/10 transition-all hover:-translate-y-0.5 hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            <Send size={16} />
            Request to join
          </button>

          <p className="mt-3 text-center text-xs leading-5 text-muted">
            You can include an optional message with your request.
          </p>
        </>
      )}
    </aside>
  );
}
