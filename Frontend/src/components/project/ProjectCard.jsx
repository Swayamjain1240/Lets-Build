import { ArrowUpRight, CalendarDays, Crown, UserRound } from "lucide-react";

import { Link } from "react-router-dom";

import ProjectStatusBadge from "./ProjectStatusBadge.jsx";
import ProjectSkillList from "./ProjectSkillList.jsx";

const formatDate = (value) => {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
};

export default function ProjectCard({ project }) {
  if (!project) return null;

  const {
    _id,
    title,
    description,
    status,
    owner,
    requiredSkills = [],
    rawRequiredSkills = [],
    updatedAt,
    accessRole,
  } = project;

  const isOwner = accessRole === "OWNER";

  const ownerName = typeof owner === "object" ? owner?.name : "Project Owner";

  const updatedDate = formatDate(updatedAt);

  return (
    <article className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-surface p-5 transition-all duration-200 hover:-translate-y-1 hover:border-brand-500/30 hover:shadow-xl hover:shadow-black/5 motion-reduce:transform-none">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-500/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100"
      />

      {/* Title and status */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-[0.13em] text-muted">
            {isOwner ? "Your workspace" : "Collaboration workspace"}
          </p>

          <h3 className="mt-2 line-clamp-2 break-words text-lg font-bold leading-6 text-heading">
            {title || "Untitled project"}
          </h3>
        </div>

        <div className="shrink-0">
          <ProjectStatusBadge status={status} />
        </div>
      </div>

      {/* Description */}
      <p className="mt-4 min-h-[4.5rem] line-clamp-3 text-sm leading-6 text-muted">
        {description?.trim() || "No project description has been added yet."}
      </p>

      {/* Required skills */}
      <div className="mt-5">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
            Required skills
          </p>

          <span className="text-[10px] tabular-nums text-muted">
            {requiredSkills.length > 0
              ? requiredSkills.length
              : rawRequiredSkills.length}
          </span>
        </div>

        <ProjectSkillList
          skills={requiredSkills}
          rawSkills={rawRequiredSkills}
          limit={4}
        />
      </div>

      {/* Ownership */}
      <div className="mt-5 rounded-xl border border-border-soft bg-background/50 p-3">
        {isOwner ? (
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-brand-500/15 bg-brand-500/10 text-brand-400">
              <Crown size={16} />
            </div>

            <div>
              <p className="text-xs font-semibold text-heading">Your project</p>

              <p className="mt-0.5 text-[10px] text-muted">
                You own this workspace
              </p>
            </div>

            <span className="ml-auto rounded-full border border-brand-500/20 bg-brand-500/5 px-2.5 py-1 text-[10px] font-semibold text-brand-400">
              Owner
            </span>
          </div>
        ) : (
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-muted">
              <UserRound size={15} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-[10px] text-muted">Project owner</p>

              <p className="truncate text-xs font-semibold text-heading">
                {ownerName || "Project Owner"}
              </p>
            </div>

            <span className="shrink-0 rounded-full border border-border bg-surface px-2.5 py-1 text-[10px] font-medium text-muted">
              Collaborator
            </span>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="mt-auto pt-5">
        {updatedDate && (
          <div className="flex items-center gap-2 text-[11px] text-muted">
            <CalendarDays size={14} />
            <span>Updated {updatedDate}</span>
          </div>
        )}

        <Link
          to={`/projects/${_id}`}
          aria-label={`Open ${title || "project"} workspace`}
          className="mt-4 flex min-h-11 items-center justify-between border-t border-border-soft pt-4 text-sm font-semibold text-heading transition-colors hover:text-brand-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
        >
          <span>Open workspace</span>

          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-muted transition-all group-hover:border-brand-500/25 group-hover:bg-brand-500/10 group-hover:text-brand-400">
            <ArrowUpRight size={17} />
          </span>
        </Link>
      </div>
    </article>
  );
}
