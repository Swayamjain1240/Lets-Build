import { ArrowLeft, Lock, Pencil, Trash2, Unlock } from "lucide-react";

import { Link } from "react-router-dom";

import RecruitmentStatusBadge from "./RecruitmentStatusBadge.jsx";

export default function RecruitmentHeader({
  recruitment,
  isOwner = false,
  managing = false,
  deleting = false,
  onToggleStatus,
  onDelete,
}) {
  return (
    <section className="relative isolate overflow-hidden rounded-3xl border border-border bg-surface p-6 sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-28 -z-10 h-72 w-72 rounded-full bg-brand-500/10 blur-3xl"
      />

      <Link
        to="/recruitments"
        className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-heading"
      >
        <ArrowLeft size={16} />
        Back to recruitments
      </Link>

      <div className="mt-8 flex flex-col gap-6 xl:flex-row xl:items-start xl:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full border border-brand-500/20 bg-brand-500/5 px-3 py-1 text-xs font-semibold text-brand-400">
              Collaboration opportunity
            </span>

            <RecruitmentStatusBadge isOpen={recruitment.isOpen} />
          </div>

          <h1 className="mt-5 max-w-3xl break-words text-2xl font-bold leading-tight tracking-tight text-heading sm:text-3xl lg:text-4xl">
            {recruitment.title || "Untitled recruitment"}
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">
            Explore the opportunity, review the required skills, and see whether
            this project is a good fit for your interests and experience.
          </p>
        </div>

        {isOwner && (
          <div className="flex shrink-0 flex-col gap-2 sm:flex-row sm:flex-wrap xl:justify-end">
            <Link
              to={`/recruitments/${recruitment._id}/edit`}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-background/60 px-4 py-2.5 text-sm font-semibold text-heading transition-colors hover:border-brand-500/30 hover:bg-background"
            >
              <Pencil size={16} />
              Edit details
            </Link>

            <button
              type="button"
              onClick={onToggleStatus}
              disabled={managing || deleting}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-background/60 px-4 py-2.5 text-sm font-semibold text-heading transition-colors hover:border-brand-500/30 hover:bg-background disabled:cursor-not-allowed disabled:opacity-50"
            >
              {recruitment.isOpen ? <Lock size={16} /> : <Unlock size={16} />}

              {managing
                ? "Updating..."
                : recruitment.isOpen
                  ? "Close recruitment"
                  : "Reopen recruitment"}
            </button>

            <button
              type="button"
              onClick={onDelete}
              disabled={deleting || managing}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-500/20 bg-red-500/5 px-4 py-2.5 text-sm font-semibold text-red-400 transition-colors hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Trash2 size={16} />

              {deleting ? "Deleting..." : "Delete"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
