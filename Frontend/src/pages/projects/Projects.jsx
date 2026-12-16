import {
  CheckCircle2,
  Clock3,
  Layers3,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
} from "lucide-react";

import { useMemo, useState } from "react";

import { Link } from "react-router-dom";

import ProjectGrid from "../../components/project/ProjectGrid.jsx";
import useProjects from "../../hooks/useProjects.js";

import { PROJECT_STATUS_OPTIONS } from "../../utils/projectValidation.js";

const normalizeText = (value = "") => String(value).toLowerCase().trim();

function ProjectStat({ label, value, description, Icon }) {
  return (
    <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-border bg-surface p-4 sm:p-5">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-500/20 bg-brand-500/10 text-brand-400">
        <Icon size={19} />
      </div>

      <div className="min-w-0">
        <p className="text-xs font-medium text-muted">{label}</p>

        <p className="mt-0.5 text-xl font-bold tabular-nums text-heading">
          {value}
        </p>

        <p className="mt-0.5 truncate text-[11px] text-muted">{description}</p>
      </div>
    </div>
  );
}

export default function Projects() {
  const { projects, loading, error, refresh } = useProjects();

  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");

  const sortedProjects = useMemo(() => {
    return [...projects].sort(
      (a, b) =>
        (new Date(b.updatedAt).getTime() || 0) -
        (new Date(a.updatedAt).getTime() || 0),
    );
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const query = normalizeText(search);

    return sortedProjects.filter((project) => {
      const skills = [
        ...(project.requiredSkills || []),
        ...(project.rawRequiredSkills || []),
      ]
        .map((item) => {
          if (typeof item === "string") {
            return item;
          }

          return item?.displayName || item?.name || "";
        })
        .join(" ");

      const searchableText = [
        project.title,
        project.description,
        skills,
        typeof project.owner === "object" ? project.owner?.name : "",
      ]
        .map(normalizeText)
        .join(" ");

      const matchesSearch = !query || searchableText.includes(query);

      const matchesStatus = !status || project.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [sortedProjects, search, status]);

  const statusCounts = useMemo(() => {
    return {
      total: projects.length,
      inProgress: projects.filter((project) => project.status === "IN_PROGRESS")
        .length,
      completed: projects.filter((project) => project.status === "COMPLETED")
        .length,
    };
  }, [projects]);

  const hasFilters = Boolean(search.trim() || status);

  const clearFilters = () => {
    setSearch("");
    setStatus("");
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">
      {/* Header */}
      <header className="relative isolate overflow-hidden rounded-3xl border border-border bg-surface p-6 sm:p-8 lg:p-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 -z-10 h-72 w-72 rounded-full bg-brand-500/10 blur-3xl"
        />

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/20 bg-brand-500/5 px-3 py-1.5 text-xs font-semibold text-brand-400">
              <Sparkles size={14} />
              Your workspaces
            </span>

            <h1 className="mt-5 text-3xl font-bold tracking-tight text-heading sm:text-4xl">
              Projects that move
              <span className="block text-brand-400">ideas forward.</span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-muted sm:text-base">
              Keep track of the projects you own and the teams you collaborate
              with. Open a workspace to see its details, team, and progress.
            </p>
          </div>

          <Link
            to="/projects/new"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/10 transition-all hover:-translate-y-0.5 hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            <Plus size={18} />
            Create project
          </Link>
        </div>
      </header>

      {/* Project overview */}
      <section
        aria-label="Project overview"
        className="grid gap-3 sm:grid-cols-3"
      >
        <ProjectStat
          label="All projects"
          value={statusCounts.total}
          description="Workspaces available to you"
          Icon={Layers3}
        />

        <ProjectStat
          label="In progress"
          value={statusCounts.inProgress}
          description="Projects currently being built"
          Icon={Clock3}
        />

        <ProjectStat
          label="Completed"
          value={statusCounts.completed}
          description="Projects marked as complete"
          Icon={CheckCircle2}
        />
      </section>

      {/* Search and filters */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-heading">
            Your project workspaces
          </h2>

          <p className="mt-1 text-sm text-muted">
            Find a project by name, description, skill, or status.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-4 sm:p-5">
          <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_220px_auto] md:items-end">
            <div className="min-w-0">
              <label
                htmlFor="project-search"
                className="mb-2 block text-xs font-semibold text-muted"
              >
                Search projects
              </label>

              <div className="relative">
                <Search
                  size={17}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
                />

                <input
                  id="project-search"
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Project name, skill, description..."
                  autoComplete="off"
                  className="h-11 w-full rounded-xl border border-border bg-background py-2.5 pl-10 pr-4 text-sm text-heading outline-none transition-colors placeholder:text-muted hover:border-brand-500/25 focus:border-brand-500/50 focus:ring-2 focus:ring-brand-500/10"
                />
              </div>
            </div>

            <div className="min-w-0">
              <label
                htmlFor="project-status-filter"
                className="mb-2 block text-xs font-semibold text-muted"
              >
                Project status
              </label>

              <select
                id="project-status-filter"
                value={status}
                onChange={(event) => setStatus(event.target.value)}
                className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-heading outline-none transition-colors hover:border-brand-500/25 focus:border-brand-500/50 focus:ring-2 focus:ring-brand-500/10"
              >
                <option value="">All statuses</option>

                {PROJECT_STATUS_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={clearFilters}
              disabled={!hasFilters}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border bg-background px-4 text-sm font-semibold text-muted transition-colors hover:border-brand-500/30 hover:bg-surface hover:text-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Clear filters
            </button>
          </div>

          {hasFilters && (
            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border-soft pt-4">
              <span className="text-xs font-medium text-muted">
                Active filters:
              </span>

              {search.trim() && (
                <span className="max-w-full truncate rounded-full border border-brand-500/20 bg-brand-500/5 px-3 py-1.5 text-xs font-medium text-brand-400">
                  Search: {search.trim()}
                </span>
              )}

              {status && (
                <span className="rounded-full border border-brand-500/20 bg-brand-500/5 px-3 py-1.5 text-xs font-medium text-brand-400">
                  Status:{" "}
                  {PROJECT_STATUS_OPTIONS.find(
                    (option) => option.value === status,
                  )?.label || status}
                </span>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Project list */}
      <section className="space-y-4">
        <div className="flex flex-col gap-2 border-b border-border-soft pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-heading">All projects</h2>

            <p className="mt-1 text-sm text-muted">
              {loading
                ? "Loading your workspaces..."
                : hasFilters
                  ? `Showing ${filteredProjects.length} of ${projects.length} projects`
                  : `${projects.length} ${
                      projects.length === 1 ? "project" : "projects"
                    } available`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {!loading && !error && (
              <span className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium tabular-nums text-muted">
                {filteredProjects.length}{" "}
                {filteredProjects.length === 1 ? "result" : "results"}
              </span>
            )}

            <button
              type="button"
              onClick={refresh}
              disabled={loading}
              aria-label="Refresh projects"
              className="inline-flex h-9 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-3 text-xs font-semibold text-muted transition-colors hover:border-brand-500/30 hover:text-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
              Refresh
            </button>
          </div>
        </div>

        <ProjectGrid
          projects={filteredProjects}
          loading={loading}
          error={error}
          onRetry={refresh}
          filtered={hasFilters}
          onClear={clearFilters}
        />
      </section>
    </div>
  );
}
