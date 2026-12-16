import { Code2, Search, Sparkles, Users } from "lucide-react";

import { useMemo, useState } from "react";

import DeveloperFilters from "../../components/user/DeveloperFilters.jsx";
import DeveloperGrid from "../../components/user/DeveloperGrid.jsx";

import useDevelopers from "../../hooks/useDevelopers.js";
import useAuth from "../../hooks/useAuth.js";

import { gsap, useGSAP } from "../../lib/gsap.js";

const normalizeText = (value = "") => String(value).toLowerCase().trim();

const getSkillName = (skill) => {
  if (typeof skill === "string") {
    return skill;
  }

  return skill?.displayName || skill?.name || "";
};

function DiscoveryStat({ label, value, description, Icon }) {
  return (
    <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-border bg-surface p-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-500/20 bg-brand-500/10 text-brand-400">
        <Icon size={19} />
      </div>

      <div className="min-w-0">
        <p className="text-xs font-medium text-muted">{label}</p>

        <p className="mt-0.5 truncate text-xl font-bold tabular-nums text-heading">
          {value}
        </p>

        <p className="mt-0.5 truncate text-[11px] text-muted">{description}</p>
      </div>
    </div>
  );
}

export default function Developers() {
  const { user } = useAuth();

  const { developers, loading, error, refresh } = useDevelopers();

  const [search, setSearch] = useState("");
  const [skill, setSkill] = useState("");
  const [experience, setExperience] = useState("");

  // Exclude the currently authenticated developer.
  const otherDevelopers = useMemo(() => {
    return developers.filter(
      (developer) => String(developer._id) !== String(user?._id),
    );
  }, [developers, user?._id]);

  // Build the skill filter from the available developer profiles.
  const skillOptions = useMemo(() => {
    const skillMap = new Map();

    otherDevelopers.forEach((developer) => {
      const allSkills =
        developer.skills?.length > 0
          ? developer.skills
          : developer.rawSkills || [];

      allSkills.forEach((item) => {
        const label = getSkillName(item);
        const value = normalizeText(label);

        if (value && !skillMap.has(value)) {
          skillMap.set(value, label);
        }
      });
    });

    return Array.from(skillMap, ([value, label]) => ({
      value,
      label,
    })).sort((a, b) => a.label.localeCompare(b.label));
  }, [otherDevelopers]);

  // Filter locally without changing the existing API.
  const filteredDevelopers = useMemo(() => {
    const query = normalizeText(search);

    return otherDevelopers.filter((developer) => {
      const allSkills =
        developer.skills?.length > 0
          ? developer.skills
          : developer.rawSkills || [];

      const skillNames = allSkills.map((item) =>
        normalizeText(getSkillName(item)),
      );

      const searchableText = [
        developer.name,
        developer.bio,
        developer.college?.name,
        developer.college?.branch,
        ...skillNames,
      ]
        .map(normalizeText)
        .join(" ");

      const matchesSearch = !query || searchableText.includes(query);

      const matchesSkill = !skill || skillNames.includes(skill);

      const matchesExperience =
        !experience || developer.experience === experience;

      return matchesSearch && matchesSkill && matchesExperience;
    });
  }, [otherDevelopers, search, skill, experience]);

  const hasFilters = Boolean(search.trim() || skill || experience);

  const clearFilters = () => {
    setSearch("");
    setSkill("");
    setExperience("");
  };

  const activeFilterLabels = useMemo(() => {
    const labels = [];

    if (search.trim()) {
      labels.push(`Search: "${search.trim()}"`);
    }

    if (skill) {
      const selectedSkill = skillOptions.find(
        (option) => option.value === skill,
      );

      labels.push(`Skill: ${selectedSkill?.label || skill}`);
    }

    if (experience) {
      labels.push(`Experience: ${experience}`);
    }

    return labels;
  }, [search, skill, experience, skillOptions]);

  useGSAP(() => {
    gsap.from(".developers-header", {
      opacity: 0,
      y: 14,
      duration: 0.55,
      ease: "power3.out",
    });
  }, []);

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">
      {/* Discovery hero */}
      <header className="developers-header relative isolate overflow-hidden rounded-3xl border border-border bg-surface p-6 sm:p-8 lg:p-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 -z-10 h-72 w-72 rounded-full bg-brand-500/10 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 left-1/3 -z-10 h-64 w-64 rounded-full bg-cyan-400/[0.06] blur-3xl"
        />

        <div className="relative flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/20 bg-brand-500/5 px-3 py-1.5 text-xs font-semibold text-brand-400">
              <Sparkles size={14} />
              Developer community
            </span>

            <h1 className="mt-5 text-3xl font-bold tracking-tight text-heading sm:text-4xl">
              Find the people
              <span className="block text-brand-400">who build with you.</span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-muted sm:text-base">
              Discover developers, explore their technical skills, and connect
              with people who can help turn your next idea into a real project.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-border bg-background/60 p-4 sm:min-w-56">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500/10 text-brand-400">
              <Users size={23} />
            </div>

            <div>
              <p className="text-2xl font-bold tabular-nums text-heading">
                {otherDevelopers.length}
              </p>

              <p className="text-xs text-muted">Developer profiles</p>
            </div>
          </div>
        </div>
      </header>

      {/* Overview */}
      <section
        aria-label="Developer discovery overview"
        className="grid gap-3 sm:grid-cols-3"
      >
        <DiscoveryStat
          label="Available profiles"
          value={otherDevelopers.length}
          description="Other onboarded developers"
          Icon={Users}
        />

        <DiscoveryStat
          label="Technologies"
          value={skillOptions.length}
          description="Skills represented in profiles"
          Icon={Code2}
        />

        <DiscoveryStat
          label="Matching profiles"
          value={filteredDevelopers.length}
          description="Based on your current filters"
          Icon={Search}
        />
      </section>

      {/* Search and filters */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-heading">
            Discover your next teammate
          </h2>

          <p className="mt-1 text-sm text-muted">
            Search by developer, technology, education, or experience.
          </p>
        </div>

        <DeveloperFilters
          search={search}
          skill={skill}
          experience={experience}
          skillOptions={skillOptions}
          onSearchChange={setSearch}
          onSkillChange={setSkill}
          onExperienceChange={setExperience}
          onClear={clearFilters}
          hasFilters={hasFilters}
        />

        {/* Active filters */}
        {activeFilterLabels.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-medium text-muted">
              Active filters
            </span>

            {activeFilterLabels.map((label) => (
              <span
                key={label}
                className="inline-flex max-w-full items-center rounded-full border border-brand-500/20 bg-brand-500/5 px-3 py-1.5 text-xs font-medium text-brand-400"
              >
                <span className="truncate">{label}</span>
              </span>
            ))}

            <button
              type="button"
              onClick={clearFilters}
              className="rounded-lg px-2 py-1 text-xs font-semibold text-muted transition-colors hover:text-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
            >
              Clear all
            </button>
          </div>
        )}
      </section>

      {/* Results */}
      <section className="space-y-4">
        <div className="flex flex-col gap-2 border-b border-border-soft pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-heading">Developers</h2>

            <p className="mt-1 text-sm text-muted">
              {loading
                ? "Finding developer profiles..."
                : hasFilters
                  ? `Showing ${filteredDevelopers.length} of ${otherDevelopers.length} profiles`
                  : `${otherDevelopers.length} developer ${
                      otherDevelopers.length === 1 ? "profile" : "profiles"
                    } available`}
            </p>
          </div>

          {!loading && !error && (
            <span className="w-fit rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium tabular-nums text-muted">
              {filteredDevelopers.length}{" "}
              {filteredDevelopers.length === 1 ? "result" : "results"}
            </span>
          )}
        </div>

        <DeveloperGrid
          developers={filteredDevelopers}
          loading={loading}
          error={error}
          onRetry={refresh}
          hasFilters={hasFilters}
          onClear={clearFilters}
        />
      </section>
    </div>
  );
}
