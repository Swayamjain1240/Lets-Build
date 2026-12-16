import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock3,
  FolderKanban,
  LockKeyhole,
  Save,
  Settings2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { Link, Navigate, useNavigate, useParams } from "react-router-dom";

import ProjectFormFields from "../../components/project/ProjectFormFields.jsx";
import ProjectDetailSkeleton from "../../components/project/ProjectDetailSkeleton.jsx";
import ProjectStatusBadge from "../../components/project/ProjectStatusBadge.jsx";

import useProjectDetails from "../../hooks/useProjectDetails.js";
import useProjectForm from "../../hooks/useProjectForm.js";
import useAuth from "../../hooks/useAuth.js";

import { updateProject } from "../../services/projectService.js";

import { toProjectForm } from "../../utils/projectPayload.js";

import { getOnboardingSkills } from "../../utils/onboardingValidation.js";

const getId = (value) =>
  String(typeof value === "object" ? value?._id || "" : value || "");

export default function EditProject() {
  const { id } = useParams();

  const { project, loading, error } = useProjectDetails(id);

  if (loading) {
    return <ProjectDetailSkeleton />;
  }

  if (error || !project) {
    return <Navigate to={`/projects/${id}`} replace />;
  }

  return <EditProjectForm key={project._id} project={project} />;
}

function EditProjectForm({ project }) {
  const navigate = useNavigate();
  const { user } = useAuth();

  const isOwner = getId(project.owner) === getId(user?._id);

  const form = useProjectForm({
    initialValues: toProjectForm(project),

    saveProject: (payload) => updateProject(project._id, payload),
  });

  const skills = getOnboardingSkills(form.formData.requiredSkills);

  if (!isOwner) {
    return <Navigate to={`/projects/${project._id}`} replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();

    const response = await form.submit();

    if (!response) return;

    navigate(`/projects/${project._id}`, { replace: true });
  };

  const updated = {
    title: form.formData.title.trim() || "Your project title",

    description:
      form.formData.description.trim() ||
      "Your project description will appear here.",

    status: form.formData.status,
  };

  return (
    <div className="workspace-edit-project mx-auto max-w-7xl space-y-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to={`/projects/${project._id}`}
          className="group inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-heading"
        >
          <ArrowLeft
            size={16}
            className="transition-transform group-hover:-translate-x-1"
          />
          Back to project
        </Link>

        <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/[0.06] px-3 py-1.5 text-[10px] font-semibold text-amber-400">
          <ShieldCheck size={13} />
          Project owner access
        </div>
      </div>

      <header className="relative isolate overflow-hidden rounded-[28px] border border-border bg-surface p-6 shadow-xl shadow-black/[0.05] sm:p-8 lg:p-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 -z-10 h-80 w-80 rounded-full bg-violet-500/15 blur-[100px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 left-1/3 -z-10 h-64 w-64 rounded-full bg-cyan-400/[0.08] blur-[90px]"
        />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-500/20 bg-brand-500/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-brand-400">
              <Settings2 size={13} />
              Project settings
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-heading sm:text-4xl lg:text-[42px]">
              Refine your
              <span className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-500 bg-clip-text text-transparent">
                project workspace.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-muted sm:text-base">
              Update your project information, improve its description and
              adjust the technical requirements as your idea evolves.
            </p>
          </div>

          <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-border bg-background/55 p-4 backdrop-blur-sm lg:min-w-60">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-brand-500/20 bg-brand-500/10 text-brand-400">
              <FolderKanban size={20} />
            </div>

            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-muted">
                Editing workspace
              </p>

              <p className="mt-1 truncate text-sm font-bold text-heading">
                {project.title}
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_350px]">
        <section className="min-w-0 overflow-hidden rounded-[24px] border border-border bg-surface shadow-xl shadow-black/[0.04]">
          <div className="h-1 w-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-600" />

          <div className="p-5 sm:p-7 lg:p-8">
            <div className="mb-7 flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-brand-500/20 bg-brand-500/10 text-brand-400">
                <Settings2 size={20} />
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-brand-400">
                  Workspace configuration
                </p>

                <h2 className="mt-1 text-xl font-bold text-heading">
                  Update project details
                </h2>

                <p className="mt-1.5 text-xs leading-5 text-muted">
                  Changes will be saved to your existing project.
                </p>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              aria-busy={form.saving}
              className="space-y-7"
            >
              <ProjectFormFields
                formData={form.formData}
                errors={form.errors}
                onChange={form.change}
                disabled={form.saving}
              />

              {form.formError && (
                <div
                  role="alert"
                  aria-live="assertive"
                  className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-400"
                >
                  <ShieldCheck size={17} className="mt-0.5 shrink-0" />

                  <p className="leading-6">{form.formError}</p>
                </div>
              )}

              <div className="border-t border-border-soft pt-6">
                <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <Link
                    to={`/projects/${project._id}`}
                    aria-disabled={form.saving}
                    className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border px-5 text-sm font-semibold text-heading transition-colors hover:bg-background ${
                      form.saving ? "pointer-events-none opacity-50" : ""
                    }`}
                  >
                    Cancel
                  </Link>

                  <button
                    type="submit"
                    disabled={form.saving}
                    className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 px-6 text-sm font-bold text-white shadow-lg shadow-blue-950/20 transition-all hover:-translate-y-0.5 hover:shadow-xl disabled:pointer-events-none disabled:opacity-55"
                  >
                    {form.saving ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white" />
                        Saving changes...
                      </>
                    ) : (
                      <>
                        <Save size={17} />
                        Save changes
                        <ArrowRight
                          size={16}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </>
                    )}
                  </button>
                </div>

                <p className="mt-4 text-center text-[11px] leading-5 text-muted">
                  Your existing project will be updated. No new workspace will
                  be created.
                </p>
              </div>
            </form>
          </div>
        </section>

        <aside className="min-w-0 space-y-5 lg:sticky lg:top-6">
          <section className="relative isolate overflow-hidden rounded-2xl border border-border bg-surface p-5 shadow-lg shadow-black/[0.04] sm:p-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-14 -top-20 -z-10 h-48 w-48 rounded-full bg-brand-500/10 blur-[65px]"
            />

            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-brand-400">
                  Live preview
                </p>

                <h3 className="mt-1 text-base font-bold text-heading">
                  Updated workspace
                </h3>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand-500/20 bg-brand-500/10 text-brand-400">
                <FolderKanban size={19} />
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-border-soft bg-background/55 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wide text-muted">
                  Project status
                </span>

                <ProjectStatusBadge status={updated.status} />
              </div>

              <h4 className="mt-5 break-words text-base font-bold text-heading">
                {updated.title}
              </h4>

              <p className="mt-2 whitespace-pre-line break-words text-xs leading-6 text-muted">
                {updated.description}
              </p>

              <div className="mt-5 border-t border-border-soft pt-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-[0.13em] text-muted">
                    Required skills
                  </span>

                  <span className="text-[10px] font-semibold text-muted">
                    {skills.length} added
                  </span>
                </div>

                {skills.length > 0 ? (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {skills.slice(0, 8).map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-brand-500/20 bg-brand-500/[0.07] px-2.5 py-1.5 text-[10px] font-semibold text-brand-300"
                      >
                        {skill}
                      </span>
                    ))}

                    {skills.length > 8 && (
                      <span className="rounded-lg border border-border px-2.5 py-1.5 text-[10px] text-muted">
                        +{skills.length - 8}
                      </span>
                    )}
                  </div>
                ) : (
                  <p className="mt-2 text-xs text-muted">
                    Your required skills will appear here.
                  </p>
                )}
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2 rounded-xl border border-emerald-500/15 bg-emerald-500/[0.045] p-3">
              <CheckCircle2
                size={15}
                className="mt-0.5 shrink-0 text-emerald-400"
              />

              <p className="text-[11px] leading-5 text-muted">
                This preview updates as you edit the form. Your project is
                updated only after selecting Save changes.
              </p>
            </div>
          </section>

          <section className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <Clock3 size={17} className="text-brand-400" />

              <h3 className="text-sm font-bold text-heading">
                Current project
              </h3>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wide text-muted">
                  Original title
                </p>

                <p className="mt-1.5 break-words text-sm font-semibold text-heading">
                  {project.title}
                </p>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-wide text-muted">
                  Current status
                </p>

                <div className="mt-2">
                  <ProjectStatusBadge status={project.status} />
                </div>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-wide text-muted">
                  Last updated
                </p>

                <p className="mt-1.5 text-xs text-muted">
                  {project.updatedAt
                    ? new Date(project.updatedAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })
                    : "Date unavailable"}
                </p>
              </div>
            </div>
          </section>

          <div className="flex items-start gap-3 rounded-2xl border border-border-soft bg-background/40 p-4">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-400/15 bg-cyan-400/10 text-cyan-400">
              <LockKeyhole size={17} />
            </div>

            <div>
              <p className="text-xs font-bold text-heading">
                Owner-controlled settings
              </p>

              <p className="mt-1 text-[11px] leading-5 text-muted">
                Only the project owner can update these project details. Your
                existing team and workspace remain associated with this project.
              </p>
            </div>
          </div>

          <Link
            to={`/projects/${project._id}`}
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 text-sm font-semibold text-heading transition-colors hover:border-brand-500/30 hover:bg-surface-hover"
          >
            Return to project
            <ArrowLeft size={15} />
          </Link>
        </aside>
      </div>
    </div>
  );
}
