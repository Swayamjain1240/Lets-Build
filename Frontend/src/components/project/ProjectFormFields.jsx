import {
  AlignLeft,
  CheckCircle2,
  Code2,
  FileText,
  Lightbulb,
  Settings2,
  Wrench,
} from "lucide-react";

import { PROJECT_STATUS_OPTIONS } from "../../utils/projectValidation.js";

const fieldClass = `
  w-full min-h-12 rounded-xl border border-border
  bg-background/75 px-4 py-3
  text-sm text-heading outline-none
  placeholder:text-muted
  transition-all duration-200
  focus:border-brand-500/60
  focus:ring-2 focus:ring-brand-500/10
  disabled:cursor-not-allowed disabled:opacity-50
`;

const statusDescriptions = {
  IDEATION: "Planning your idea and defining its direction.",
  IN_PROGRESS: "Actively developing and building the project.",
  COMPLETED: "The project's planned development is complete.",
};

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

  const describedBy =
    [description ? descriptionId : null, error ? errorId : null]
      .filter(Boolean)
      .join(" ") || undefined;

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
        <p
          id={descriptionId}
          className="mt-2 flex items-start gap-1.5 text-[11px] leading-5 text-muted"
        >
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

      {children?.props?.["aria-describedby"] !== describedBy ? null : null}
    </div>
  );
}

export default function ProjectFormFields({
  formData,
  errors,
  onChange,
  disabled = false,
}) {
  const currentStatus = PROJECT_STATUS_OPTIONS.find(
    (option) => option.value === formData.status,
  );

  return (
    <div className="space-y-7">
      <section className="space-y-5">
        <div className="flex items-center gap-2 border-b border-border-soft pb-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-brand-500/20 bg-brand-500/10 text-brand-400">
            <Lightbulb size={16} />
          </div>

          <div>
            <h3 className="text-sm font-bold text-heading">
              Basic information
            </h3>

            <p className="mt-0.5 text-[10px] text-muted">
              Introduce your project idea.
            </p>
          </div>
        </div>

        <Field
          label="Project title"
          htmlFor="project-title"
          error={errors.title}
          required
          description="Choose a short, descriptive name for your workspace."
        >
          <input
            id="project-title"
            name="title"
            type="text"
            value={formData.title}
            onChange={onChange}
            disabled={disabled}
            aria-required="true"
            aria-invalid={Boolean(errors.title)}
            aria-describedby={
              errors.title
                ? "project-title-error project-title-description"
                : "project-title-description"
            }
            autoComplete="off"
            placeholder="For example: AI Resume Analyzer"
            className={`${fieldClass} ${
              errors.title
                ? "border-red-500/60 focus:border-red-500 focus:ring-red-500/10"
                : ""
            }`}
          />
        </Field>

        <Field
          label="Project description"
          htmlFor="project-description"
          error={errors.description}
          required
          description="Explain the problem, your goals and what you intend to build."
        >
          <div className="relative">
            <div className="pointer-events-none absolute left-4 top-4 text-muted">
              <AlignLeft size={16} />
            </div>

            <textarea
              id="project-description"
              name="description"
              value={formData.description}
              onChange={onChange}
              disabled={disabled}
              aria-required="true"
              aria-invalid={Boolean(errors.description)}
              aria-describedby={
                errors.description
                  ? "project-description-error project-description-description"
                  : "project-description-description"
              }
              rows={7}
              placeholder="Describe your idea, the problem you want to solve, the goals of your project and how you imagine building it..."
              className={`${fieldClass} min-h-40 resize-y pl-11 leading-6 ${
                errors.description
                  ? "border-red-500/60 focus:border-red-500 focus:ring-red-500/10"
                  : ""
              }`}
            />
          </div>

          <div className="mt-3 flex items-start gap-2 rounded-xl border border-cyan-400/15 bg-cyan-400/[0.045] p-3">
            <FileText size={15} className="mt-0.5 shrink-0 text-cyan-400" />

            <p className="text-[11px] leading-5 text-muted">
              This description belongs to your private project workspace. Public
              recruitment uses a separate public summary.
            </p>
          </div>
        </Field>
      </section>

      <section className="space-y-5">
        <div className="flex items-center gap-2 border-b border-border-soft pb-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/15 bg-cyan-400/10 text-cyan-400">
            <Code2 size={16} />
          </div>

          <div>
            <h3 className="text-sm font-bold text-heading">
              Technical requirements
            </h3>

            <p className="mt-0.5 text-[10px] text-muted">
              Define the technologies your project needs.
            </p>
          </div>
        </div>

        <Field
          label="Required skills"
          htmlFor="project-skills"
          error={errors.requiredSkills}
          required
          description="Separate each technology or skill using a comma."
        >
          <div className="relative">
            <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted">
              <Wrench size={16} />
            </div>

            <input
              id="project-skills"
              name="requiredSkills"
              type="text"
              value={formData.requiredSkills}
              onChange={onChange}
              disabled={disabled}
              aria-required="true"
              aria-invalid={Boolean(errors.requiredSkills)}
              aria-describedby={
                errors.requiredSkills
                  ? "project-skills-error project-skills-description"
                  : "project-skills-description"
              }
              placeholder="React, Node.js, MongoDB, Python"
              className={`${fieldClass} pl-11 ${
                errors.requiredSkills
                  ? "border-red-500/60 focus:border-red-500 focus:ring-red-500/10"
                  : ""
              }`}
            />
          </div>
        </Field>

        <div className="rounded-xl border border-border-soft bg-background/40 p-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.13em] text-muted">
            Examples of technical skills
          </p>

          <div className="mt-3 flex flex-wrap gap-2">
            {["React", "Node.js", "MongoDB", "Java", "Python", "Docker"].map(
              (skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-border bg-surface px-2.5 py-1.5 text-[10px] font-medium text-muted"
                >
                  {skill}
                </span>
              ),
            )}
          </div>
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex items-center gap-2 border-b border-border-soft pb-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-violet-400/15 bg-violet-400/10 text-violet-400">
            <Settings2 size={16} />
          </div>

          <div>
            <h3 className="text-sm font-bold text-heading">Workspace status</h3>

            <p className="mt-0.5 text-[10px] text-muted">
              Set the current development stage.
            </p>
          </div>
        </div>

        <Field
          label="Project status"
          htmlFor="project-status"
          error={errors.status}
          description="You can update this status later from your project settings."
        >
          <select
            id="project-status"
            name="status"
            value={formData.status}
            onChange={onChange}
            disabled={disabled}
            aria-invalid={Boolean(errors.status)}
            aria-describedby={
              errors.status
                ? "project-status-error project-status-description"
                : "project-status-description"
            }
            className={`${fieldClass} cursor-pointer ${
              errors.status
                ? "border-red-500/60 focus:border-red-500 focus:ring-red-500/10"
                : ""
            }`}
          >
            {PROJECT_STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </Field>

        {currentStatus && (
          <div className="flex items-start gap-3 rounded-xl border border-brand-500/15 bg-brand-500/[0.045] p-4">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-brand-500/20 bg-brand-500/10 text-brand-400">
              <CheckCircle2 size={16} />
            </div>

            <div>
              <p className="text-xs font-semibold text-heading">
                {currentStatus.label}
              </p>

              <p className="mt-1 text-[11px] leading-5 text-muted">
                {statusDescriptions[currentStatus.value]}
              </p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
