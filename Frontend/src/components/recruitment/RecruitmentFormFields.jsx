import {
  BriefcaseBusiness,
  CheckCircle2,
  Code2,
  Eye,
  LockKeyhole,
  Megaphone,
  ShieldCheck,
  Wrench,
} from "lucide-react";

const fieldClass = `
  w-full min-h-12 rounded-xl
  border border-border
  bg-background/75
  px-4 py-3
  text-sm text-heading
  outline-none
  transition-all duration-200
  placeholder:text-muted
  focus:border-brand-500/60
  focus:ring-2 focus:ring-brand-500/10
  disabled:cursor-not-allowed
  disabled:opacity-50
`;

function Field({
  label,
  htmlFor,
  error,
  description,
  required = false,
  children,
}) {
  const errorId = `${htmlFor}-error`;
  const descriptionId = `${htmlFor}-description`;

  return (
    <div className="min-w-0">
      <label
        htmlFor={htmlFor}
        className="mb-2.5 flex flex-wrap items-center gap-1.5 text-sm font-semibold text-heading"
      >
        {label}

        {required && (
          <span aria-hidden="true" className="text-red-400">
            *
          </span>
        )}
      </label>

      {children}

      {description && (
        <p id={descriptionId} className="mt-2 text-[11px] leading-5 text-muted">
          {description}
        </p>
      )}

      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-2 flex items-start gap-1.5 text-xs leading-5 text-red-400"
        >
          <span aria-hidden="true">!</span>
          {error}
        </p>
      )}
    </div>
  );
}

export default function RecruitmentFormFields({
  formData,
  errors,
  projects = [],
  onChange,
  disabled = false,
}) {
  const title = formData.title || "";
  const publicSummary = formData.publicSummary || "";
  const requiredSkills = formData.requiredSkills || "";

  return (
    <div className="space-y-7">
      {/* Project association */}
      <section className="space-y-5">
        <div className="flex items-center gap-2 border-b border-border-soft pb-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-brand-500/20 bg-brand-500/10 text-brand-400">
            <BriefcaseBusiness size={16} />
          </div>

          <div>
            <h3 className="text-sm font-bold text-heading">
              Project association
            </h3>

            <p className="mt-0.5 text-[10px] text-muted">
              Choose the project for this opportunity.
            </p>
          </div>
        </div>

        <Field
          label="Project"
          htmlFor="recruitment-project"
          error={errors.project}
          required
          description="You can publish recruitment only for a project that you own."
        >
          <div className="relative">
            <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted">
              <BriefcaseBusiness size={16} />
            </div>

            <select
              id="recruitment-project"
              name="project"
              value={formData.project}
              onChange={onChange}
              disabled={disabled}
              aria-required="true"
              aria-invalid={Boolean(errors.project)}
              aria-describedby={
                errors.project
                  ? "recruitment-project-description recruitment-project-error"
                  : "recruitment-project-description"
              }
              className={`${fieldClass} appearance-none pl-11 pr-10 ${
                errors.project
                  ? "border-red-500/60 focus:border-red-500 focus:ring-red-500/10"
                  : ""
              }`}
            >
              <option value="">Select your project</option>

              {projects.map((project) => (
                <option key={project._id} value={project._id}>
                  {project.title}
                </option>
              ))}
            </select>

            <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted">
              <svg
                viewBox="0 0 20 20"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <path d="m5 7 5 5 5-5" />
              </svg>
            </div>
          </div>
        </Field>
      </section>

      {/* Public opportunity details */}
      <section className="space-y-5">
        <div className="flex items-center gap-2 border-b border-border-soft pb-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/15 bg-cyan-400/10 text-cyan-400">
            <Megaphone size={16} />
          </div>

          <div>
            <h3 className="text-sm font-bold text-heading">
              Public opportunity details
            </h3>

            <p className="mt-0.5 text-[10px] text-muted">
              Introduce the role to the community.
            </p>
          </div>
        </div>

        <Field
          label="Recruitment title"
          htmlFor="recruitment-title"
          error={errors.title}
          required
          description="Keep the title specific so developers understand what you're looking for."
        >
          <input
            id="recruitment-title"
            name="title"
            type="text"
            value={title}
            onChange={onChange}
            disabled={disabled}
            maxLength={120}
            aria-required="true"
            aria-invalid={Boolean(errors.title)}
            aria-describedby={
              errors.title
                ? "recruitment-title-description recruitment-title-error"
                : "recruitment-title-description"
            }
            placeholder="Looking for a React Developer"
            className={`${fieldClass} ${
              errors.title
                ? "border-red-500/60 focus:border-red-500 focus:ring-red-500/10"
                : ""
            }`}
          />

          <div className="mt-2 flex justify-end">
            <span
              className={`text-[10px] tabular-nums ${
                title.length > 110 ? "text-amber-400" : "text-muted"
              }`}
            >
              {title.length}/120
            </span>
          </div>
        </Field>

        <Field
          label="Public summary"
          htmlFor="recruitment-summary"
          error={errors.publicSummary}
          required
          description="Explain the opportunity, the work involved and the type of developer you hope to find."
        >
          <div className="relative">
            <div className="pointer-events-none absolute left-4 top-4 text-muted">
              <Eye size={16} />
            </div>

            <textarea
              id="recruitment-summary"
              name="publicSummary"
              value={publicSummary}
              onChange={onChange}
              disabled={disabled}
              rows={7}
              maxLength={300}
              aria-required="true"
              aria-invalid={Boolean(errors.publicSummary)}
              aria-describedby={
                errors.publicSummary
                  ? "recruitment-summary-description recruitment-summary-error"
                  : "recruitment-summary-description"
              }
              placeholder="Describe the opportunity, what the developer will contribute and the kind of collaboration you're looking for..."
              className={`${fieldClass} min-h-40 resize-y pl-11 leading-6 ${
                errors.publicSummary
                  ? "border-red-500/60 focus:border-red-500 focus:ring-red-500/10"
                  : ""
              }`}
            />
          </div>

          <div className="mt-2 flex items-center justify-between gap-3">
            <span className="text-[11px] text-muted">
              Visible to other developers
            </span>

            <span
              className={`shrink-0 text-[10px] tabular-nums ${
                publicSummary.length > 270 ? "text-amber-400" : "text-muted"
              }`}
            >
              {publicSummary.length}/300
            </span>
          </div>

          <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-400/15 bg-amber-400/[0.045] p-3">
            <ShieldCheck size={15} className="mt-0.5 shrink-0 text-amber-400" />

            <p className="text-[11px] leading-5 text-muted">
              This is public information. Do not copy private project
              descriptions, credentials or confidential information here.
            </p>
          </div>
        </Field>
      </section>

      {/* Technical requirements */}
      <section className="space-y-5">
        <div className="flex items-center gap-2 border-b border-border-soft pb-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-violet-400/15 bg-violet-400/10 text-violet-400">
            <Code2 size={16} />
          </div>

          <div>
            <h3 className="text-sm font-bold text-heading">
              Technical requirements
            </h3>

            <p className="mt-0.5 text-[10px] text-muted">
              Specify the skills relevant to this opportunity.
            </p>
          </div>
        </div>

        <Field
          label="Required skills"
          htmlFor="recruitment-skills"
          error={errors.requiredSkills}
          required
          description="Separate each skill using commas."
        >
          <div className="relative">
            <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted">
              <Wrench size={16} />
            </div>

            <input
              id="recruitment-skills"
              name="requiredSkills"
              type="text"
              value={requiredSkills}
              onChange={onChange}
              disabled={disabled}
              aria-required="true"
              aria-invalid={Boolean(errors.requiredSkills)}
              aria-describedby={
                errors.requiredSkills
                  ? "recruitment-skills-description recruitment-skills-error"
                  : "recruitment-skills-description"
              }
              placeholder="React, Tailwind CSS, Node.js"
              className={`${fieldClass} pl-11 ${
                errors.requiredSkills
                  ? "border-red-500/60 focus:border-red-500 focus:ring-red-500/10"
                  : ""
              }`}
            />
          </div>

          {requiredSkills.trim() && (
            <div className="mt-3 flex flex-wrap gap-2">
              {requiredSkills
                .split(",")
                .map((skill) => skill.trim())
                .filter(Boolean)
                .slice(0, 12)
                .map((skill, index) => (
                  <span
                    key={`${skill}-${index}`}
                    className="inline-flex max-w-full items-center gap-1.5 rounded-lg border border-brand-500/20 bg-brand-500/[0.07] px-2.5 py-1.5 text-[10px] font-semibold text-brand-300"
                  >
                    <Code2 size={11} />
                    <span className="break-words">{skill}</span>
                  </span>
                ))}
            </div>
          )}
        </Field>
      </section>

      {/* Publishing settings */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 border-b border-border-soft pb-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-400/15 bg-emerald-400/10 text-emerald-400">
            <ShieldCheck size={16} />
          </div>

          <div>
            <h3 className="text-sm font-bold text-heading">
              Publishing settings
            </h3>

            <p className="mt-0.5 text-[10px] text-muted">
              Control whether developers can discover this opportunity.
            </p>
          </div>
        </div>

        <label
          htmlFor="recruitment-open"
          className={`flex cursor-pointer items-center justify-between gap-4 rounded-xl border p-4 transition-all ${
            formData.isOpen
              ? "border-emerald-500/25 bg-emerald-500/[0.045]"
              : "border-border bg-background/50"
          }`}
        >
          <div className="flex min-w-0 items-start gap-3">
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                formData.isOpen
                  ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                  : "border-border bg-surface text-muted"
              }`}
            >
              {formData.isOpen ? (
                <CheckCircle2 size={19} />
              ) : (
                <LockKeyhole size={18} />
              )}
            </div>

            <div className="min-w-0">
              <p className="text-sm font-semibold text-heading">
                Open recruitment
              </p>

              <p className="mt-1 text-xs leading-5 text-muted">
                {formData.isOpen
                  ? "Developers can discover this opportunity while it is open."
                  : "This recruitment will be created as closed."}
              </p>
            </div>
          </div>

          <input
            id="recruitment-open"
            type="checkbox"
            name="isOpen"
            checked={formData.isOpen}
            onChange={onChange}
            disabled={disabled}
            className="h-5 w-5 shrink-0 cursor-pointer accent-violet-500 disabled:cursor-not-allowed"
          />
        </label>
      </section>
    </div>
  );
}
