import { ArrowUpRight, GraduationCap, Sparkles } from "lucide-react";

import { Link } from "react-router-dom";

import Avatar from "./Avatar.jsx";
import SkillBadge from "./SkillBadge.jsx";

const getSkillKey = (skill, index) => {
  if (typeof skill === "string") {
    return skill || index;
  }

  return skill?._id || skill?.name || skill?.displayName || index;
};

export default function DeveloperCard({ developer }) {
  if (!developer) return null;

  const {
    _id,
    name,
    profilePicture,
    bio,
    skills = [],
    rawSkills = [],
    experience,
    college,
  } = developer;

  const displayName = name || "Developer";

  const displaySkills = skills.length > 0 ? skills : rawSkills;

  const visibleSkills = displaySkills.slice(0, 4);

  const remainingSkills = Math.max(
    displaySkills.length - visibleSkills.length,
    0,
  );

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface p-5 transition-all duration-200 hover:-translate-y-1 hover:border-brand-500/30 hover:shadow-xl hover:shadow-black/5 motion-reduce:transform-none">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-500/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100"
      />

      {/* Identity */}
      <div className="flex items-start gap-4">
        <Avatar
          src={profilePicture}
          name={displayName}
          size="lg"
          className="ring-2 ring-border ring-offset-2 ring-offset-surface"
        />

        <div className="min-w-0 flex-1 pt-0.5">
          <h3 className="truncate text-base font-bold text-heading">
            {displayName}
          </h3>

          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-500/20 bg-brand-500/5 px-2.5 py-1 text-[10px] font-semibold text-brand-400">
              <Sparkles size={11} />
              {experience || "Experience not added"}
            </span>
          </div>
        </div>
      </div>

      {/* Bio */}
      <div className="mt-5 flex-1">
        <p className="line-clamp-3 min-h-[4.5rem] text-sm leading-6 text-muted">
          {bio?.trim() ||
            "This developer hasn't added a bio yet. Visit their profile to learn more."}
        </p>

        {/* Skills */}
        <div className="mt-5">
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
              Technologies
            </p>

            {displaySkills.length > 0 && (
              <span className="text-[10px] tabular-nums text-muted">
                {displaySkills.length}{" "}
                {displaySkills.length === 1 ? "skill" : "skills"}
              </span>
            )}
          </div>

          {visibleSkills.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {visibleSkills.map((item, index) => (
                <SkillBadge
                  key={getSkillKey(item, index)}
                  skill={item}
                  className="max-w-full truncate"
                />
              ))}

              {remainingSkills > 0 && (
                <span className="inline-flex items-center rounded-lg border border-border bg-background px-2.5 py-1 text-xs font-medium text-muted">
                  +{remainingSkills} more
                </span>
              )}
            </div>
          ) : (
            <p className="rounded-xl border border-dashed border-border bg-background/50 px-3 py-2.5 text-xs text-muted">
              No skills listed yet.
            </p>
          )}
        </div>
      </div>

      {/* Education */}
      <div className="mt-5 flex min-w-0 items-start gap-2.5 rounded-xl border border-border-soft bg-background/50 px-3 py-3">
        <GraduationCap size={17} className="mt-0.5 shrink-0 text-muted" />

        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-wide text-muted">
            Education
          </p>

          <p className="mt-1 truncate text-xs font-medium text-heading">
            {college?.name || "Education not added"}
          </p>

          {college?.branch && (
            <p className="mt-1 truncate text-[11px] text-muted">
              {college.branch}
            </p>
          )}
        </div>
      </div>

      {/* Profile action */}
      <div className="mt-5 border-t border-border-soft pt-4">
        <Link
          to={`/developers/${_id}`}
          aria-label={`View ${displayName}'s profile`}
          className="flex min-h-10 items-center justify-between rounded-lg text-sm font-semibold text-heading transition-colors hover:text-brand-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
        >
          <span>Explore profile</span>

          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-muted transition-all group-hover:border-brand-500/25 group-hover:bg-brand-500/10 group-hover:text-brand-400">
            <ArrowUpRight size={17} />
          </span>
        </Link>
      </div>
    </article>
  );
}
