import { AlertCircle, RefreshCw } from "lucide-react";

import ProjectCard from "./ProjectCard.jsx";
import ProjectSkeleton from "./ProjectSkeleton.jsx";
import ProjectEmptyState from "./ProjectEmptyState.jsx";

export default function ProjectGrid({
  projects = [],
  loading = false,
  error = "",
  onRetry,
  filtered = false,
  onClear,
}) {
  if (loading) {
    return (
      <div role="status" aria-busy="true" aria-label="Loading projects">
        <ProjectSkeleton cards={6} />
        <span className="sr-only">Loading project workspaces...</span>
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
          Unable to load projects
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
            <RefreshCw size={15} />
            Try again
          </button>
        )}
      </section>
    );
  }

  if (projects.length === 0) {
    return <ProjectEmptyState filtered={filtered} onClear={onClear} />;
  }

  return (
    <div
      className="grid min-w-0 gap-4 sm:grid-cols-2 xl:grid-cols-3"
      aria-label="Project workspaces"
    >
      {projects.map((project) => (
        <ProjectCard key={project._id} project={project} />
      ))}
    </div>
  );
}
