import { AlertCircle, BriefcaseBusiness, SearchX } from "lucide-react";

import RecruitmentCard from "./RecruitmentCard.jsx";
import RecruitmentSkeleton from "./RecruitmentSkeleton.jsx";

import { Link } from "react-router-dom";

export default function RecruitmentGrid({
  recruitments = [],
  loading = false,
  error = "",
  onRetry,
  filtered = false,
  onClear,
}) {
  if (loading) {
    return (
      <div
        role="status"
        aria-busy="true"
        aria-label="Loading recruitment opportunities"
      >
        <RecruitmentSkeleton cards={6} />

        <span className="sr-only">
          Loading open recruitment opportunities...
        </span>
      </div>
    );
  }

  if (error) {
    return (
      <section
        role="alert"
        className="rounded-3xl border border-border bg-surface px-6 py-12 text-center sm:px-10"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/5 text-red-400">
          <AlertCircle size={25} />
        </div>

        <h2 className="mt-5 text-lg font-bold text-heading">
          Unable to load opportunities
        </h2>

        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
          {error}
        </p>

        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="mt-6 inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
          >
            Try again
          </button>
        )}
      </section>
    );
  }

  if (recruitments.length === 0) {
    return (
      <section className="relative isolate overflow-hidden rounded-3xl border border-dashed border-border bg-surface/60 px-6 py-14 text-center sm:px-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 -z-10 h-48 w-48 -translate-x-1/2 rounded-full bg-brand-500/[0.06] blur-3xl"
        />

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-brand-500/15 bg-brand-500/[0.06] text-brand-400">
          {filtered ? <SearchX size={28} /> : <BriefcaseBusiness size={28} />}
        </div>

        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-brand-400">
          {filtered ? "Search results" : "Collaboration opportunities"}
        </p>

        <h2 className="mt-2 text-xl font-bold text-heading">
          {filtered ? "No matching opportunities" : "No open opportunities yet"}
        </h2>

        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted">
          {filtered
            ? "Try another search term, select a different skill, or view opportunities posted by everyone."
            : "There are no open recruitment listings right now. You can create an opportunity for a project you own."}
        </p>

        {filtered ? (
          <button
            type="button"
            onClick={onClear}
            className="mt-6 inline-flex min-h-10 items-center justify-center rounded-xl border border-border bg-background px-5 py-2.5 text-sm font-semibold text-heading transition-colors hover:border-brand-500/30 hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
          >
            Clear filters
          </button>
        ) : (
          <Link
            to="/recruitments/new"
            className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
          >
            <BriefcaseBusiness size={16} />
            Create opportunity
          </Link>
        )}
      </section>
    );
  }

  return (
    <div
      className="grid min-w-0 gap-4 sm:grid-cols-2 xl:grid-cols-3"
      aria-label="Open recruitment opportunities"
    >
      {recruitments.map((recruitment) => (
        <RecruitmentCard key={recruitment._id} recruitment={recruitment} />
      ))}
    </div>
  );
}
