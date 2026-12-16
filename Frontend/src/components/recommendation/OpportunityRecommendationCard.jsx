import { ArrowUpRight, FolderKanban } from "lucide-react";

import { Link } from "react-router-dom";

import RecruitmentSkillList from "../recruitment/RecruitmentSkillList.jsx";
import RecruitmentStatusBadge from "../recruitment/RecruitmentStatusBadge.jsx";
import MatchScore from "./MatchScore.jsx";

export default function OpportunityRecommendationCard({ recommendation }) {
  if (!recommendation) return null;

  const opportunity =
    recommendation.recruitment || recommendation.opportunity || recommendation;

  const score = recommendation.score ?? 0;

  if (!opportunity?._id) {
    return null;
  }

  const project =
    typeof opportunity.project === "object" ? opportunity.project : null;

  const skills = opportunity.requiredSkills || [];

  return (
    <article className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-surface p-5 transition-all duration-200 hover:-translate-y-1 hover:border-brand-500/30 hover:shadow-xl hover:shadow-black/5 motion-reduce:transform-none">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-500/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100"
      />

      {/* Heading and match score */}
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-500/20 bg-brand-500/10 text-brand-400">
          <FolderKanban size={19} />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="line-clamp-2 break-words text-base font-bold leading-6 text-heading">
            {opportunity.title || "Collaboration opportunity"}
          </h3>

          {project?.title && (
            <p className="mt-1.5 truncate text-xs text-muted">
              {project.title}
            </p>
          )}
        </div>

        <MatchScore score={score} />
      </div>

      {/* Status */}
      <div className="mt-4">
        <RecruitmentStatusBadge isOpen={opportunity.isOpen} />
      </div>

      {/* Summary */}
      <p className="mt-4 min-h-[4.5rem] line-clamp-3 text-sm leading-6 text-muted">
        {opportunity.publicSummary?.trim() ||
          "No public summary is available for this opportunity."}
      </p>

      {/* Skills */}
      <div className="mt-5">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
            Skills needed
          </p>

          <span className="text-[10px] tabular-nums text-muted">
            {skills.length}
          </span>
        </div>

        <RecruitmentSkillList skills={skills} limit={4} />
      </div>

      {/* Action */}
      <div className="mt-auto border-t border-border-soft pt-4 mt-5">
        <Link
          to={`/recruitments/${opportunity._id}`}
          aria-label={`View ${opportunity.title || "opportunity"}`}
          className="flex min-h-10 items-center justify-between rounded-lg text-sm font-semibold text-heading transition-colors hover:text-brand-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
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
