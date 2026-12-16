import { AlertCircle, SearchX, Users } from "lucide-react";

import DeveloperCard from "./DeveloperCard.jsx";
import ProfileSkeleton from "../profile/ProfileSkeleton.jsx";

export default function DeveloperGrid({
  developers = [],
  loading = false,
  error = "",
  onRetry,
  hasFilters = false,
  onClear,
}) {
  if (loading) {
    return (
      <div role="status" aria-label="Loading developers" aria-busy="true">
        <ProfileSkeleton cards={6} />
        <span className="sr-only">Loading developer profiles...</span>
      </div>
    );
  }

  if (error) {
    return (
      <section className="rounded-3xl border border-border bg-surface px-6 py-12 text-center sm:px-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/5 text-red-400">
          <AlertCircle size={25} />
        </div>

        <h3 className="mt-5 text-lg font-bold text-heading">
          Unable to load developers
        </h3>

        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
          {error}
        </p>

        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="mt-6 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            Try again
          </button>
        )}
      </section>
    );
  }

  if (developers.length === 0) {
    return (
      <section className="relative isolate overflow-hidden rounded-3xl border border-dashed border-border bg-surface/60 px-6 py-14 text-center sm:px-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 -z-10 h-48 w-48 -translate-x-1/2 rounded-full bg-brand-500/[0.06] blur-3xl"
        />

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-brand-500/15 bg-brand-500/[0.06] text-brand-400">
          {hasFilters ? <SearchX size={28} /> : <Users size={28} />}
        </div>

        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-brand-400">
          {hasFilters ? "No matching profiles" : "Developer community"}
        </p>

        <h3 className="mt-2 text-xl font-bold text-heading">
          {hasFilters
            ? "No developers match your filters"
            : "More developers are on their way"}
        </h3>

        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted">
          {hasFilters
            ? "Try another search term or adjust your technology and experience filters to discover more developers."
            : "There aren't any other developer profiles to show yet. Check back as more people join the community."}
        </p>

        {hasFilters && onClear && (
          <button
            type="button"
            onClick={onClear}
            className="mt-6 inline-flex items-center justify-center rounded-xl border border-border bg-background px-5 py-2.5 text-sm font-semibold text-heading transition-colors hover:border-brand-500/30 hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
          >
            Clear all filters
          </button>
        )}
      </section>
    );
  }

  return (
    <div
      className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
      aria-label="Developer profiles"
    >
      {developers.map((developer) => (
        <DeveloperCard key={developer._id} developer={developer} />
      ))}
    </div>
  );
}
