import { FileText, FolderKanban, Wrench } from "lucide-react";

import RecruitmentSkillList from "./RecruitmentSkillList.jsx";

export default function RecruitmentOverview({ recruitment }) {
  const project =
    typeof recruitment.project === "object" ? recruitment.project : null;

  const skills = recruitment.requiredSkills || [];

  return (
    <div className="space-y-5">
      <section className="rounded-3xl border border-border bg-surface p-6 sm:p-7">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-brand-500/20 bg-brand-500/10 text-brand-400">
            <FileText size={20} />
          </div>

          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-400">
              Overview
            </p>

            <h2 className="mt-1 text-lg font-semibold text-heading">
              About this opportunity
            </h2>
          </div>
        </div>

        <div className="mt-6 rounded-2xl bg-background/60 p-4 sm:p-5">
          <p className="whitespace-pre-line text-sm leading-7 text-muted">
            {recruitment.publicSummary || "No public summary available."}
          </p>
        </div>
      </section>

      <section className="rounded-3xl border border-border bg-surface p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-brand-500/20 bg-brand-500/10 text-brand-400">
              <Wrench size={20} />
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-400">
                What you should know
              </p>

              <h2 className="mt-1 text-lg font-semibold text-heading">
                Required skills
              </h2>
            </div>
          </div>

          <span className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium tabular-nums text-muted">
            {skills.length} {skills.length === 1 ? "skill" : "skills"}
          </span>
        </div>

        <div className="mt-6">
          <RecruitmentSkillList skills={skills} limit={10} />
        </div>

        <p className="mt-5 border-t border-border-soft pt-4 text-xs leading-5 text-muted">
          These skills are listed by the project owner as relevant to the
          collaboration.
        </p>
      </section>

      {project?.title && (
        <section className="rounded-3xl border border-border bg-surface p-6 sm:p-7">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-brand-500/20 bg-brand-500/10 text-brand-400">
              <FolderKanban size={20} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-400">
                Associated workspace
              </p>

              <h2 className="mt-1 text-lg font-semibold text-heading">
                Project
              </h2>

              <div className="mt-5 rounded-2xl border border-border-soft bg-background/60 p-4">
                <p className="break-words text-sm font-semibold text-heading">
                  {project.title}
                </p>

                <p className="mt-2 text-xs leading-5 text-muted">
                  Private project details are not exposed publicly through this
                  listing.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
