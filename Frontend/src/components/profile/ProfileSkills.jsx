import { Code2, Sparkles } from "lucide-react";

import SkillBadge from "../user/SkillBadge.jsx";

export default function ProfileSkills({
  skills = [],
  rawSkills = [],
  variant = "default",
}) {
  const featured = variant === "developer";

  const displaySkills = skills.length > 0 ? skills : rawSkills;

  return (
    <section
      className={`rounded-2xl border border-border bg-surface ${
        featured ? "p-5 shadow-lg shadow-black/[0.04] sm:p-7" : "p-6"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/15 bg-cyan-400/10 text-cyan-400">
            <Code2 size={19} />
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-cyan-400">
              Technical expertise
            </p>

            <h2 className="mt-0.5 text-base font-bold text-heading">
              Skills and technologies
            </h2>
          </div>
        </div>

        <span className="rounded-full border border-border bg-background/65 px-3 py-1.5 text-[10px] font-bold tabular-nums text-muted">
          {displaySkills.length}{" "}
          {displaySkills.length === 1 ? "SKILL" : "SKILLS"}
        </span>
      </div>

      {displaySkills.length > 0 ? (
        <div className="mt-6">
          {featured && (
            <div className="mb-3 flex items-center gap-2 text-[11px] text-muted">
              <Sparkles size={13} className="text-brand-400" />
              Technologies this developer works with
            </div>
          )}

          <div className="flex flex-wrap gap-2.5">
            {displaySkills.map((skill, index) => (
              <SkillBadge
                key={skill?._id || skill?.name || skill || index}
                skill={skill}
                className={
                  featured
                    ? "rounded-xl border border-brand-500/20 bg-brand-500/[0.07] px-3 py-2 text-xs font-semibold text-brand-300 transition-all hover:-translate-y-0.5 hover:border-brand-500/40 hover:bg-brand-500/10"
                    : ""
                }
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-5 rounded-xl border border-dashed border-border-soft bg-background/45 px-4 py-5">
          <p className="text-sm font-medium text-heading">
            Skills haven't been added yet
          </p>

          <p className="mt-1 text-xs leading-5 text-muted">
            Technical skills will appear here when this developer adds them.
          </p>
        </div>
      )}
    </section>
  );
}
