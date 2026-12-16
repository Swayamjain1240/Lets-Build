import {
  AlertCircle,
  ArrowRight,
  BriefcaseBusiness,
  Code2,
  FolderKanban,
  RefreshCw,
  Sparkles,
  Users,
} from "lucide-react";

import { useCallback, useMemo, useState } from "react";

import { Link } from "react-router-dom";

import useProjects from "../../hooks/useProjects.js";
import useAuth from "../../hooks/useAuth.js";
import useRecommendations from "../../hooks/useRecommendations.js";

import {
  getDeveloperRecommendations,
  getOpportunityRecommendations,
} from "../../services/recommendationService.js";

import DeveloperRecommendationCard from "../../components/recommendation/DeveloperRecommendationCard.jsx";
import OpportunityRecommendationCard from "../../components/recommendation/OpportunityRecommendationCard.jsx";
import RecommendationSkeleton from "../../components/recommendation/RecommendationSkeleton.jsx";

const getId = (value) => {
  if (!value) return "";

  if (typeof value === "object") {
    return String(value._id || value.id || "");
  }

  return String(value);
};

function OverviewCard({ label, value, description, Icon }) {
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

function SectionHeading({ eyebrow, title, description, Icon, count }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <div className="flex items-center gap-2 text-brand-400">
          <Icon size={17} />

          <p className="text-xs font-semibold uppercase tracking-[0.12em]">
            {eyebrow}
          </p>
        </div>

        <h2 className="mt-2 text-xl font-bold tracking-tight text-heading">
          {title}
        </h2>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          {description}
        </p>
      </div>

      {typeof count === "number" && (
        <span className="w-fit shrink-0 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium tabular-nums text-muted">
          {count} {count === 1 ? "match" : "matches"}
        </span>
      )}
    </div>
  );
}

function RecommendationError({ message, onRetry }) {
  return (
    <section
      role="alert"
      className="rounded-2xl border border-border bg-surface px-5 py-9 text-center sm:px-8"
    >
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-red-500/20 bg-red-500/5 text-red-400">
        <AlertCircle size={22} />
      </div>

      <h3 className="mt-4 text-base font-bold text-heading">
        Recommendations unavailable
      </h3>

      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
        {message}
      </p>

      <button
        type="button"
        onClick={onRetry}
        className="mt-5 inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-border bg-background px-4 py-2 text-sm font-semibold text-heading transition-colors hover:border-brand-500/30 hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
      >
        <RefreshCw size={15} />
        Try again
      </button>
    </section>
  );
}

function EmptyRecommendationState({ Icon, title, description, action }) {
  return (
    <section className="relative isolate overflow-hidden rounded-2xl border border-dashed border-border bg-surface/60 px-6 py-10 text-center sm:px-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-40 w-40 -translate-x-1/2 rounded-full bg-brand-500/[0.06] blur-3xl"
      />

      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-brand-500/15 bg-brand-500/[0.06] text-brand-400">
        <Icon size={24} />
      </div>

      <h3 className="mt-5 text-lg font-bold text-heading">{title}</h3>

      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
        {description}
      </p>

      {action}
    </section>
  );
}

function ProjectLoadError({ message, onRetry }) {
  return (
    <section
      role="alert"
      className="rounded-2xl border border-border bg-surface px-5 py-8 text-center"
    >
      <AlertCircle size={23} className="mx-auto text-red-400" />

      <h3 className="mt-3 font-semibold text-heading">
        Unable to load your projects
      </h3>

      <p className="mt-2 text-sm leading-6 text-muted">{message}</p>

      <button
        type="button"
        onClick={onRetry}
        className="mt-4 inline-flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-2 text-sm font-semibold text-heading hover:bg-surface"
      >
        <RefreshCw size={15} />
        Reload projects
      </button>
    </section>
  );
}

function RecommendationResults({
  state,
  emptyTitle,
  emptyDescription,
  renderItem,
}) {
  if (state.loading) {
    return <RecommendationSkeleton cards={3} />;
  }

  if (state.error) {
    return (
      <RecommendationError message={state.error} onRetry={state.refresh} />
    );
  }

  if (state.recommendations.length === 0) {
    return (
      <EmptyRecommendationState
        Icon={Sparkles}
        title={emptyTitle}
        description={emptyDescription}
      />
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {state.recommendations.map(renderItem)}
    </div>
  );
}

export default function Recommendations() {
  const { user } = useAuth();

  const {
    projects,
    loading: projectsLoading,
    error: projectsError,
    refresh: refreshProjects,
  } = useProjects();

  const [selectedProject, setSelectedProject] = useState("");

  const ownedProjects = useMemo(
    () =>
      projects.filter((project) => getId(project.owner) === getId(user?._id)),
    [projects, user?._id],
  );

  const selectedProjectData = useMemo(
    () =>
      ownedProjects.find((project) => getId(project._id) === selectedProject) ||
      null,
    [ownedProjects, selectedProject],
  );

  const opportunityFetcher = useCallback(
    (config) => getOpportunityRecommendations(config),
    [],
  );

  const developerFetcher = useCallback(
    (config) => getDeveloperRecommendations(selectedProject, config),
    [selectedProject],
  );

  const opportunities = useRecommendations({
    fetchRecommendations: opportunityFetcher,
  });

  const developers = useRecommendations({
    fetchRecommendations: developerFetcher,
    enabled: Boolean(selectedProject),
  });

  const opportunityCount = opportunities.recommendations.length;

  const developerCount = developers.recommendations.length;

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8">
      {/* Hero */}
      <header className="relative isolate overflow-hidden rounded-3xl border border-border bg-surface p-6 sm:p-8 lg:p-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 -z-10 h-72 w-72 rounded-full bg-brand-500/10 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 left-1/3 -z-10 h-64 w-64 rounded-full bg-cyan-400/[0.06] blur-3xl"
        />

        <div className="relative max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/20 bg-brand-500/5 px-3 py-1.5 text-xs font-semibold text-brand-400">
            <Sparkles size={14} />
            AI-powered matching
          </span>

          <h1 className="mt-5 text-3xl font-bold tracking-tight text-heading sm:text-4xl">
            Better connections.
            <span className="block text-brand-400">
              Better things to build.
            </span>
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
            Explore collaboration opportunities that align with your developer
            profile, and discover people whose skills match the projects you
            own.
          </p>
        </div>
      </header>

      {/* Overview */}
      <section
        aria-label="Recommendation overview"
        className="grid gap-3 sm:grid-cols-3"
      >
        <OverviewCard
          label="Opportunity matches"
          value={opportunityCount}
          description="Relevant open opportunities"
          Icon={BriefcaseBusiness}
        />

        <OverviewCard
          label="Your projects"
          value={ownedProjects.length}
          description="Projects available for matching"
          Icon={FolderKanban}
        />

        <OverviewCard
          label="Developer matches"
          value={selectedProject ? developerCount : "—"}
          description={
            selectedProject
              ? "For the selected project"
              : "Choose a project to discover people"
          }
          Icon={Users}
        />
      </section>

      {/* Opportunity recommendations */}
      <section className="space-y-5">
        <SectionHeading
          eyebrow="For your profile"
          title="Recommended opportunities"
          description="Explore open recruitment listings selected for their relevance to your developer skills and profile."
          Icon={BriefcaseBusiness}
          count={
            !opportunities.loading && !opportunities.error
              ? opportunityCount
              : undefined
          }
        />

        <RecommendationResults
          state={opportunities}
          emptyTitle="No opportunity matches yet"
          emptyDescription="There aren't any relevant open opportunities to show right now. Keep your developer profile and skills updated, then check back for new matches."
          renderItem={(recommendation) => (
            <OpportunityRecommendationCard
              key={
                recommendation.recruitment?._id ||
                recommendation.opportunity?._id ||
                recommendation._id
              }
              recommendation={recommendation}
            />
          )}
        />
      </section>

      {/* Developer recommendations */}
      <section className="space-y-5">
        <div className="flex flex-col gap-5 rounded-2xl border border-border bg-surface p-5 sm:p-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-brand-400">
              <Users size={17} />

              <p className="text-xs font-semibold uppercase tracking-[0.12em]">
                Build your team
              </p>
            </div>

            <h2 className="mt-2 text-xl font-bold tracking-tight text-heading">
              Recommended developers
            </h2>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
              Choose one of your projects to find developers whose skills align
              with the technologies it requires.
            </p>
          </div>

          <div className="w-full shrink-0 lg:max-w-sm">
            <label
              htmlFor="recommendation-project"
              className="mb-2 block text-xs font-semibold text-muted"
            >
              Select a project you own
            </label>

            <select
              id="recommendation-project"
              value={selectedProject}
              onChange={(event) => setSelectedProject(event.target.value)}
              disabled={projectsLoading || Boolean(projectsError)}
              className="h-12 w-full rounded-xl border border-border bg-background px-3.5 text-sm text-heading outline-none transition-colors hover:border-brand-500/25 focus:border-brand-500/50 focus:ring-2 focus:ring-brand-500/10 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value="">
                {projectsLoading
                  ? "Loading your projects..."
                  : "Choose a project"}
              </option>

              {ownedProjects.map((project) => (
                <option key={project._id} value={project._id}>
                  {project.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        {projectsLoading ? (
          <div
            role="status"
            aria-label="Loading your projects"
            className="rounded-2xl border border-border bg-surface p-5"
          >
            <div className="flex animate-pulse items-center gap-3 motion-reduce:animate-none">
              <div className="h-10 w-10 rounded-xl bg-surface-soft" />

              <div className="flex-1 space-y-2">
                <div className="h-3 w-40 max-w-full rounded bg-surface-soft" />
                <div className="h-3 w-56 max-w-full rounded bg-surface-soft" />
              </div>
            </div>
          </div>
        ) : projectsError ? (
          <ProjectLoadError message={projectsError} onRetry={refreshProjects} />
        ) : ownedProjects.length === 0 ? (
          <EmptyRecommendationState
            Icon={FolderKanban}
            title="Create a project to find teammates"
            description="Developer recommendations are based on a project's required skills. Create a project first, then return here to discover matching developers."
            action={
              <Link
                to="/projects/new"
                className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
              >
                Create project
                <ArrowRight size={16} />
              </Link>
            }
          />
        ) : !selectedProject ? (
          <EmptyRecommendationState
            Icon={Code2}
            title="Choose a project to get started"
            description="Select one of your projects above. We'll use its existing requirements to display matching developer recommendations."
          />
        ) : (
          <div className="space-y-4">
            {selectedProjectData && (
              <div className="flex flex-col gap-2 rounded-xl border border-brand-500/15 bg-brand-500/[0.04] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-500/10 text-brand-400">
                    <FolderKanban size={15} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-muted">
                      Matching for
                    </p>

                    <p className="truncate text-sm font-semibold text-heading">
                      {selectedProjectData.title}
                    </p>
                  </div>
                </div>

                <span className="text-xs text-muted">
                  {developers.loading
                    ? "Finding developers..."
                    : !developers.error
                      ? `${developerCount} ${
                          developerCount === 1 ? "match" : "matches"
                        }`
                      : "Matching unavailable"}
                </span>
              </div>
            )}

            <RecommendationResults
              state={developers}
              emptyTitle="No matching developers yet"
              emptyDescription="No developer profiles currently match this project's requirements. You can explore the developer directory or revisit these recommendations later."
              renderItem={(recommendation) => (
                <DeveloperRecommendationCard
                  key={
                    recommendation.developer?._id ||
                    recommendation.user?._id ||
                    recommendation._id
                  }
                  recommendation={recommendation}
                />
              )}
            />
          </div>
        )}
      </section>
    </div>
  );
}
