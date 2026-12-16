import {
  BriefcaseBusiness,
  Code2,
  Plus,
  Search,
  Sparkles,
  Users,
} from "lucide-react";

import { useMemo, useState } from "react";

import { Link } from "react-router-dom";

import RecruitmentFilters from "../../components/recruitment/RecruitmentFilters.jsx";
import RecruitmentGrid from "../../components/recruitment/RecruitmentGrid.jsx";

import useRecruitments from "../../hooks/useRecruitments.js";
import useAuth from "../../hooks/useAuth.js";

const normalize = (value = "") => String(value).toLowerCase().trim();

const getSkillName = (skill) =>
  typeof skill === "string" ? skill : skill?.displayName || skill?.name || "";

const getId = (value) => {
  if (!value) return "";

  if (typeof value === "object") {
    return String(value._id || value.id || "");
  }

  return String(value);
};

function RecruitmentStat({ label, value, description, Icon }) {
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

export default function Recruitments() {
  const { user } = useAuth();

  const { recruitments, loading, error, refresh } = useRecruitments();

  const [search, setSearch] = useState("");
  const [skill, setSkill] = useState("");
  const [ownership, setOwnership] = useState("all");

  const currentUserId = getId(user);

  const sortedRecruitments = useMemo(() => {
    return [...recruitments].sort(
      (a, b) =>
        (new Date(b.createdAt).getTime() || 0) -
        (new Date(a.createdAt).getTime() || 0),
    );
  }, [recruitments]);

  const skillOptions = useMemo(() => {
    const map = new Map();

    sortedRecruitments.forEach((recruitment) => {
      (recruitment.requiredSkills || []).forEach((item) => {
        const label = getSkillName(item);
        const value = normalize(label);

        if (value && !map.has(value)) {
          map.set(value, label);
        }
      });
    });

    return Array.from(map, ([value, label]) => ({
      value,
      label,
    })).sort((a, b) => a.label.localeCompare(b.label));
  }, [sortedRecruitments]);

  const myRecruitmentCount = useMemo(() => {
    if (!currentUserId) return 0;

    return sortedRecruitments.filter(
      (recruitment) => getId(recruitment.project?.owner) === currentUserId,
    ).length;
  }, [sortedRecruitments, currentUserId]);

  const uniqueOwnersCount = useMemo(() => {
    const owners = new Set();

    sortedRecruitments.forEach((recruitment) => {
      const ownerId = getId(recruitment.project?.owner);

      if (ownerId) {
        owners.add(ownerId);
      }
    });

    return owners.size;
  }, [sortedRecruitments]);

  const filteredRecruitments = useMemo(() => {
    const query = normalize(search);

    return sortedRecruitments.filter((recruitment) => {
      const skills = (recruitment.requiredSkills || []).map((item) =>
        normalize(getSkillName(item)),
      );

      const owner =
        typeof recruitment.project?.owner === "object"
          ? recruitment.project.owner
          : null;

      const searchable = [
        recruitment.title,
        recruitment.publicSummary,
        owner?.name,
        ...skills,
      ]
        .map(normalize)
        .join(" ");

      const matchesSearch = !query || searchable.includes(query);

      const matchesSkill = !skill || skills.includes(skill);

      const matchesOwnership =
        ownership !== "mine" || getId(owner) === currentUserId;

      return matchesSearch && matchesSkill && matchesOwnership;
    });
  }, [sortedRecruitments, search, skill, ownership, currentUserId]);

  const hasFilters = Boolean(search.trim() || skill || ownership !== "all");

  const clearFilters = () => {
    setSearch("");
    setSkill("");
    setOwnership("all");
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">
      {/* Header */}
      <header className="relative isolate overflow-hidden rounded-3xl border border-border bg-surface p-6 sm:p-8 lg:p-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 -z-10 h-72 w-72 rounded-full bg-brand-500/10 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 left-1/3 -z-10 h-64 w-64 rounded-full bg-cyan-400/[0.06] blur-3xl"
        />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/20 bg-brand-500/5 px-3 py-1.5 text-xs font-semibold text-brand-400">
              <Sparkles size={14} />
              Collaboration opportunities
            </span>

            <h1 className="mt-5 text-3xl font-bold tracking-tight text-heading sm:text-4xl">
              Find a project
              <span className="block text-brand-400">
                worth building together.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-muted sm:text-base">
              Discover open opportunities, explore the skills teams need, and
              find a place where you can contribute meaningfully.
            </p>
          </div>

          <Link
            to="/recruitments/new"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/10 transition-all hover:-translate-y-0.5 hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            <Plus size={18} />
            Create opportunity
          </Link>
        </div>
      </header>

      {/* Overview */}
      <section
        aria-label="Recruitment overview"
        className="grid gap-3 sm:grid-cols-3"
      >
        <RecruitmentStat
          label="Open opportunities"
          value={recruitments.length}
          description="Listings currently accepting interest"
          Icon={BriefcaseBusiness}
        />

        <RecruitmentStat
          label="Technologies"
          value={skillOptions.length}
          description="Skills requested by teams"
          Icon={Code2}
        />

        <RecruitmentStat
          label="Project owners"
          value={uniqueOwnersCount}
          description="People sharing opportunities"
          Icon={Users}
        />
      </section>

      {/* Search and filters */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-heading">
            Explore opportunities
          </h2>

          <p className="mt-1 text-sm text-muted">
            Search by title, summary, skill, or project owner.
          </p>
        </div>

        <RecruitmentFilters
          search={search}
          skill={skill}
          ownership={ownership}
          skillOptions={skillOptions}
          onSearchChange={setSearch}
          onSkillChange={setSkill}
          onOwnershipChange={setOwnership}
          onClear={clearFilters}
          hasFilters={hasFilters}
        />

        {hasFilters && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-muted">
              Active filters:
            </span>

            {search.trim() && (
              <span className="max-w-full truncate rounded-full border border-brand-500/20 bg-brand-500/5 px-3 py-1.5 text-xs font-medium text-brand-400">
                Search: {search.trim()}
              </span>
            )}

            {skill && (
              <span className="rounded-full border border-brand-500/20 bg-brand-500/5 px-3 py-1.5 text-xs font-medium text-brand-400">
                Skill:{" "}
                {skillOptions.find((option) => option.value === skill)?.label ||
                  skill}
              </span>
            )}

            {ownership === "mine" && (
              <span className="rounded-full border border-brand-500/20 bg-brand-500/5 px-3 py-1.5 text-xs font-medium text-brand-400">
                Posted by me
              </span>
            )}
          </div>
        )}
      </section>

      {/* Results */}
      <section className="space-y-4">
        <div className="flex flex-col gap-2 border-b border-border-soft pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-heading">
              Open opportunities
            </h2>

            <p className="mt-1 text-sm text-muted">
              {loading
                ? "Loading opportunities..."
                : hasFilters
                  ? `Showing ${filteredRecruitments.length} of ${recruitments.length} opportunities`
                  : `${recruitments.length} ${
                      recruitments.length === 1
                        ? "opportunity"
                        : "opportunities"
                    } available`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {!loading && !error && (
              <span className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium tabular-nums text-muted">
                {filteredRecruitments.length}{" "}
                {filteredRecruitments.length === 1 ? "result" : "results"}
              </span>
            )}

            <button
              type="button"
              onClick={refresh}
              disabled={loading}
              aria-label="Refresh recruitment opportunities"
              className="inline-flex h-9 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-3 text-xs font-semibold text-muted transition-colors hover:border-brand-500/30 hover:text-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Search size={14} className={loading ? "animate-pulse" : ""} />
              Refresh
            </button>
          </div>
        </div>

        <RecruitmentGrid
          recruitments={filteredRecruitments}
          loading={loading}
          error={error}
          onRetry={refresh}
          filtered={hasFilters}
          onClear={clearFilters}
          myRecruitmentCount={myRecruitmentCount}
        />
      </section>
    </div>
  );
}
