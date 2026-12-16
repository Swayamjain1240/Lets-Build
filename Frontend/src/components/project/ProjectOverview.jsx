import { AlignLeft, Code2, FileText, Sparkles, Wrench } from "lucide-react";

import ProjectSkillList from "./ProjectSkillList.jsx";

export default function ProjectOverview({ project }) {
  const requiredSkills = project.requiredSkills || [];
  const rawRequiredSkills = project.rawRequiredSkills || [];

  const skillCount =
    requiredSkills.length > 0
      ? requiredSkills.length
      : rawRequiredSkills.length;

  return (
    <div className="min-w-0 space-y-5">
      <section className="relative isolate overflow-hidden rounded-2xl border border-border bg-surface p-5 shadow-lg shadow-black/[0.04] sm:p-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-20 -z-10 h-48 w-48 rounded-full bg-brand-500/[0.08] blur-[60px]"
        />

        <div className="relative">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-500/20 bg-brand-500/10 text-brand-400">
              <FileText size={19} />
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-brand-400">
                The idea
              </p>
              <h2 className="mt-0.5 text-base font-bold text-heading">
                Project description
              </h2>
            </div>
          </div>

          {project.description ? (
            <div className="mt-6 flex gap-3">
              <AlignLeft size={17} className="mt-1 shrink-0 text-muted/70" />

              <p className="min-w-0 whitespace-pre-line break-words text-sm leading-7 text-muted sm:text-[15px]">
                {project.description}
              </p>
            </div>
          ) : (
            <div className="mt-5 rounded-xl border border-dashed border-border-soft bg-background/45 p-5">
              <p className="text-sm font-medium text-heading">
                No description added
              </p>
              <p className="mt-1 text-xs leading-5 text-muted">
                The project owner hasn't added a description yet.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-surface p-5 shadow-lg shadow-black/[0.04] sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/15 bg-cyan-400/10 text-cyan-400">
              <Wrench size={19} />
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-cyan-400">
                Technical requirements
              </p>
              <h2 className="mt-0.5 text-base font-bold text-heading">
                Required skills
              </h2>
            </div>
          </div>

          <span className="rounded-full border border-border bg-background/65 px-3 py-1.5 text-[10px] font-bold tabular-nums text-muted">
            {skillCount} {skillCount === 1 ? "SKILL" : "SKILLS"}
          </span>
        </div>

        <div className="mt-6">
          {skillCount > 0 ? (
            <>
              <div className="mb-4 flex items-center gap-2 text-[11px] text-muted">
                <Sparkles size={13} className="text-brand-400" />
                Technologies and skills needed for this project
              </div>

              <ProjectSkillList
                skills={requiredSkills}
                rawSkills={rawRequiredSkills}
                limit={10}
              />
            </>
          ) : (
            <div className="flex items-start gap-2 rounded-xl border border-dashed border-border-soft bg-background/45 p-4">
              <Code2 size={16} className="mt-0.5 shrink-0 text-muted" />

              <div>
                <p className="text-sm font-medium text-heading">
                  No required skills added
                </p>
                <p className="mt-1 text-xs leading-5 text-muted">
                  No specific technical skills have been listed for this
                  project.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
