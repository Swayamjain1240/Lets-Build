import { ArrowUpRight, CalendarDays, UserRound } from "lucide-react";

import { Link } from "react-router-dom";

import Avatar from "../user/Avatar.jsx";

import RecruitmentStatusBadge from "./RecruitmentStatusBadge.jsx";
import RecruitmentSkillList from "./RecruitmentSkillList.jsx";

const getId = (value) => {
  if (!value) return "";

  if (typeof value === "object") {
    return String(value._id || value.id || "");
  }

  return String(value);
};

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

export default function RecruitmentCard({ recruitment }) {
  if (!recruitment) return null;

  const {
    _id,
    title,
    publicSummary,
    requiredSkills = [],
    isOpen,
    project,
    createdAt,
  } = recruitment;

  const owner = typeof project?.owner === "object" ? project.owner : null;

  const ownerId = getId(owner);
  const ownerName = owner?.name || "Project owner";
  const postedDate = formatDate(createdAt);

  return (
    <article className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-surface p-5 transition-all duration-200 hover:-translate-y-1 hover:border-brand-500/30 hover:shadow-xl hover:shadow-black/5 motion-reduce:transform-none">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-500/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100"
      />

      {/* Heading */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-bold uppercase tracking-[0.13em] text-brand-400">
            Collaboration opportunity
          </p>

          <h3 className="mt-2 line-clamp-2 break-words text-lg font-bold leading-6 text-heading">
            {title || "Untitled opportunity"}
          </h3>
        </div>

        <div className="shrink-0">
          <RecruitmentStatusBadge isOpen={isOpen} />
        </div>
      </div>

      {/* Summary */}
      <p className="mt-4 min-h-[4.5rem] line-clamp-3 text-sm leading-6 text-muted">
        {publicSummary?.trim() ||
          "No public summary is available for this opportunity."}
      </p>

      {/* Skills */}
      <div className="mt-5">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
            Skills needed
          </p>

          <span className="text-[10px] tabular-nums text-muted">
            {requiredSkills.length}
          </span>
        </div>

        <RecruitmentSkillList skills={requiredSkills} limit={4} />
      </div>

      {/* Poster */}
      <div className="mt-5 flex min-w-0 items-center gap-3 rounded-xl border border-border-soft bg-background/50 p-3">
        <Avatar src={owner?.profilePicture} name={ownerName} size="sm" />

        <div className="min-w-0 flex-1">
          <p className="text-[10px] text-muted">Posted by</p>

          {ownerId ? (
            <Link
              to={`/developers/${ownerId}`}
              className="mt-0.5 block truncate text-xs font-semibold text-heading transition-colors hover:text-brand-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
            >
              {ownerName}
            </Link>
          ) : (
            <p className="mt-0.5 truncate text-xs font-semibold text-heading">
              {ownerName}
            </p>
          )}
        </div>

        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-muted">
          <UserRound size={15} />
        </div>
      </div>

      {/* Footer */}
      <div className="mt-auto pt-5">
        {postedDate && (
          <div className="flex items-center gap-2 text-[11px] text-muted">
            <CalendarDays size={14} />
            <span>Posted {postedDate}</span>
          </div>
        )}

        <Link
          to={`/recruitments/${_id}`}
          aria-label={`View ${title || "recruitment"} opportunity`}
          className="mt-4 flex min-h-11 items-center justify-between border-t border-border-soft pt-4 text-sm font-semibold text-heading transition-colors hover:text-brand-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
        >
          <span>View opportunity</span>

          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-muted transition-all group-hover:border-brand-500/25 group-hover:bg-brand-500/10 group-hover:text-brand-400">
            <ArrowUpRight size={17} />
          </span>
        </Link>
      </div>
    </article>
  );
}
