import { BriefcaseBusiness, Search, SlidersHorizontal, X } from "lucide-react";

export default function RecruitmentFilters({
  search,
  skill,
  ownership,
  skillOptions = [],
  onSearchChange,
  onSkillChange,
  onOwnershipChange,
  onClear,
  hasFilters,
}) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-4 sm:p-5">
      <div className="mb-4 flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500/10 text-brand-400">
          <SlidersHorizontal size={16} />
        </div>

        <div>
          <h3 className="text-sm font-semibold text-heading">
            Search and filters
          </h3>

          <p className="text-xs text-muted">
            Find opportunities that match your interests.
          </p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(11rem,0.65fr)_minmax(11rem,0.6fr)_auto] lg:items-end">
        {/* Search */}
        <div className="min-w-0">
          <label
            htmlFor="recruitment-search"
            className="mb-2 block text-xs font-semibold text-muted"
          >
            Search opportunities
          </label>

          <div className="relative">
            <Search
              aria-hidden="true"
              size={17}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
            />

            <input
              id="recruitment-search"
              type="search"
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Title, summary, owner..."
              autoComplete="off"
              className="h-11 w-full rounded-xl border border-border bg-background py-2.5 pl-10 pr-4 text-sm text-heading outline-none transition-colors placeholder:text-muted hover:border-brand-500/25 focus:border-brand-500/50 focus:ring-2 focus:ring-brand-500/10"
            />
          </div>
        </div>

        {/* Skill */}
        <div className="min-w-0">
          <label
            htmlFor="recruitment-skill"
            className="mb-2 block text-xs font-semibold text-muted"
          >
            Required technology
          </label>

          <select
            id="recruitment-skill"
            value={skill}
            onChange={(event) => onSkillChange(event.target.value)}
            className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-heading outline-none transition-colors hover:border-brand-500/25 focus:border-brand-500/50 focus:ring-2 focus:ring-brand-500/10"
          >
            <option value="">All skills</option>

            {skillOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Ownership */}
        <div className="min-w-0">
          <label
            htmlFor="recruitment-owner-filter"
            className="mb-2 block text-xs font-semibold text-muted"
          >
            Posted by
          </label>

          <select
            id="recruitment-owner-filter"
            value={ownership}
            onChange={(event) => onOwnershipChange(event.target.value)}
            className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-heading outline-none transition-colors hover:border-brand-500/25 focus:border-brand-500/50 focus:ring-2 focus:ring-brand-500/10"
          >
            <option value="all">Everyone</option>

            <option value="mine">Me</option>
          </select>
        </div>

        {/* Clear filters */}
        <button
          type="button"
          onClick={onClear}
          disabled={!hasFilters}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border bg-background px-4 text-sm font-semibold text-muted transition-colors hover:border-brand-500/30 hover:bg-surface hover:text-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <X size={16} />
          Clear
        </button>
      </div>

      <p className="mt-4 flex items-center gap-2 text-[11px] leading-5 text-muted">
        <BriefcaseBusiness size={13} className="shrink-0" />
        Only currently open recruitment opportunities are shown.
      </p>
    </div>
  );
}
