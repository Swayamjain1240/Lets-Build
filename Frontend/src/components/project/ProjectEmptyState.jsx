import { FolderKanban, SearchX, Sparkles } from "lucide-react";

import { Link } from "react-router-dom";

export default function ProjectEmptyState({ filtered = false, onClear }) {
  const Icon = filtered ? SearchX : FolderKanban;

  return (
    <section className="relative isolate overflow-hidden rounded-3xl border border-dashed border-border bg-surface/60 px-6 py-14 text-center sm:px-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-48 w-48 -translate-x-1/2 rounded-full bg-brand-500/[0.06] blur-3xl"
      />

      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-brand-500/15 bg-brand-500/[0.06] text-brand-400">
        <Icon size={28} />
      </div>

      <p className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brand-400">
        <Sparkles size={13} />
        {filtered ? "Search results" : "Your workspace"}
      </p>

      <h2 className="mt-2 text-xl font-bold text-heading">
        {filtered ? "No matching projects" : "Your first project starts here"}
      </h2>

      <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted">
        {filtered
          ? "We couldn't find a project matching your search and selected status. Try changing your filters."
          : "Create a workspace for your next idea, define the skills it needs, and bring your team together."}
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
          to="/projects/new"
          className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
        >
          <FolderKanban size={16} />
          Create your first project
        </Link>
      )}
    </section>
  );
}
