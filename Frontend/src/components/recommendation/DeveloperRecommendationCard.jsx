import { ArrowUpRight, Code2, GraduationCap } from "lucide-react";

import { Link } from "react-router-dom";

import Avatar from "../user/Avatar.jsx";
import SkillBadge from "../user/SkillBadge.jsx";
import MatchScore from "./MatchScore.jsx";

const getSkillKey = (skill, index) => {
  if (typeof skill === "string") {
    return skill || index;
  }

  return skill?._id || skill?.name || skill?.displayName || index;
};

export default function DeveloperRecommendationCard({ recommendation }) {
  if (!recommendation) return null;

  const developer =
    recommendation.developer || recommendation.user || recommendation;

  const score = recommendation.score ?? 0;

  if (!developer?._id) {
    return null;
  }

  const skills =
    developer.skills?.length > 0 ? developer.skills : developer.rawSkills || [];

  const visibleSkills = skills.slice(0, 4);
  const remainingSkills = Math.max(skills.length - visibleSkills.length, 0);

  return (
    <article className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-surface p-5 transition-all duration-200 hover:-translate-y-1 hover:border-brand-500/30 hover:shadow-xl hover:shadow-black/5 motion-reduce:transform-none">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-500/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100"
      />

      {/* Identity and match */}
      <div className="flex min-w-0 items-start gap-3">
        <Avatar
          src={developer.profilePicture}
          name={developer.name || "Developer"}
          size="lg"
          className="ring-2 ring-border ring-offset-2 ring-offset-surface"
        />

        <div className="min-w-0 flex-1 pt-0.5">
          <h3 className="truncate text-base font-bold text-heading">
            {developer.name || "Developer"}
          </h3>

          <p className="mt-1 text-xs text-muted">
            {developer.experience || "Experience not added"}
          </p>
        </div>

        <MatchScore score={score} />
      </div>

      {/* Bio */}
      <p className="mt-5 min-h-[4.5rem] line-clamp-3 text-sm leading-6 text-muted">
        {developer.bio?.trim() || "This developer hasn't added a bio yet."}
      </p>

      {/* Skills */}
      <div className="mt-5">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
            Skills
          </p>

          <span className="text-[10px] tabular-nums text-muted">
            {skills.length}
          </span>
        </div>

        {visibleSkills.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {visibleSkills.map((skill, index) => (
              <SkillBadge key={getSkillKey(skill, index)} skill={skill} />
            ))}

            {remainingSkills > 0 && (
              <span className="inline-flex items-center rounded-lg border border-border bg-background px-2.5 py-1 text-xs font-medium text-muted">
                +{remainingSkills} more
              </span>
            )}
          </div>
        ) : (
          <p className="rounded-xl border border-dashed border-border bg-background/50 px-3 py-2.5 text-xs text-muted">
            No skills listed.
          </p>
        )}
      </div>

      {/* Education */}
      {developer.college?.name && (
        <div className="mt-5 flex min-w-0 items-center gap-2.5 rounded-xl border border-border-soft bg-background/50 px-3 py-3">
          <GraduationCap size={16} className="shrink-0 text-muted" />

          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-muted">
              Education
            </p>

            <p className="mt-1 truncate text-xs font-medium text-heading">
              {developer.college.name}
            </p>
          </div>
        </div>
      )}

      {/* Action */}
      <div className="mt-auto border-t border-border-soft pt-4 mt-5">
        <Link
          to={`/developers/${developer._id}`}
          aria-label={`View ${developer.name || "developer"}'s profile`}
          className="flex min-h-10 items-center justify-between rounded-lg text-sm font-semibold text-heading transition-colors hover:text-brand-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
        >
          <span className="inline-flex items-center gap-2">
            <Code2 size={15} />
            View developer
          </span>

          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-muted transition-all group-hover:border-brand-500/25 group-hover:bg-brand-500/10 group-hover:text-brand-400">
            <ArrowUpRight size={17} />
          </span>
        </Link>
      </div>
    </article>
  );
}
