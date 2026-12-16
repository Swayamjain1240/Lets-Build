import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  Eye,
  LockKeyhole,
  Megaphone,
  Plus,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";

import RecruitmentFormFields from "../../components/recruitment/RecruitmentFormFields.jsx";
import ProjectSkeleton from "../../components/project/ProjectSkeleton.jsx";
import RecruitmentStatusBadge from "../../components/recruitment/RecruitmentStatusBadge.jsx";

import useRecruitmentForm from "../../hooks/useRecruitmentForm.js";
import useProjects from "../../hooks/useProjects.js";
import useAuth from "../../hooks/useAuth.js";

import { createRecruitment } from "../../services/recruitmentService.js";

const getId = (value) =>
  String(typeof value === "object" ? value?._id || "" : value || "");

export default function CreateRecruitment() {
  const navigate = useNavigate();

  const { user } = useAuth();

  const { projects, loading, error, refresh } = useProjects();

  const ownedProjects = projects.filter(
    (project) => getId(project.owner) === getId(user),
  );

  const form = useRecruitmentForm({
    saveRecruitment: createRecruitment,
  });

  const selectedProject = ownedProjects.find(
    (project) => project._id === form.formData.project,
  );

  const title = form.formData.title || "";
  const summary = form.formData.publicSummary || "";
  const requiredSkills = form.formData.requiredSkills || "";

  const previewSkills = requiredSkills
    .split(",")
    .map((skill) => skill.trim())
    .filter(Boolean);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const response = await form.submit();

    if (!response) return;

    const recruitment = response.data?.recruitment || response.data;

    const recruitmentId = recruitment?._id || recruitment?.id;

    navigate(
      recruitmentId ? `/recruitments/${recruitmentId}` : "/recruitments",
      { replace: true },
    );
  };

  if (loading) {
    return <ProjectSkeleton cards={3} />;
  }

  if (error) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-2xl items-center justify-center">
        <section className="w-full rounded-[26px] border border-border bg-surface p-8 text-center shadow-xl shadow-black/[0.05] sm:p-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-brand-500/20 bg-brand-500/10 text-brand-400">
            <BriefcaseBusiness size={25} />
          </div>

          <h2 className="mt-5 text-xl font-bold text-heading">
            Unable to load your projects
          </h2>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
            {error}
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              to="/recruitments"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border px-4 text-sm font-semibold text-heading transition-colors hover:bg-background"
            >
              <ArrowLeft size={15} />
              Back
            </Link>

            <button
              type="button"
              onClick={refresh}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand-500 px-4 text-sm font-semibold text-white transition-all hover:brightness-110"
            >
              <RefreshCw size={15} />
              Try again
            </button>
          </div>
        </section>
      </div>
    );
  }

  if (ownedProjects.length === 0) {
    return (
      <div className="mx-auto flex min-h-[65vh] max-w-2xl items-center justify-center">
        <section className="relative isolate w-full overflow-hidden rounded-[28px] border border-border bg-surface p-7 text-center shadow-xl shadow-black/[0.05] sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-20 -z-10 h-56 w-56 rounded-full bg-brand-500/10 blur-[70px]"
          />

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-brand-500/20 bg-brand-500/10 text-brand-400">
            <BriefcaseBusiness size={27} />
          </div>

          <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-400">
            Recruitment workspace
          </p>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-heading">
            Create a project first
          </h1>

          <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-muted">
            Recruitment opportunities must be associated with a project that you
            own. Create your project first, then publish an opportunity to
            invite developers.
          </p>

          <div className="mx-auto mt-6 max-w-sm rounded-xl border border-border-soft bg-background/45 p-4 text-left">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-400/15 bg-cyan-400/10 text-cyan-400">
                <LockKeyhole size={17} />
              </div>

              <div>
                <p className="text-xs font-semibold text-heading">
                  Owner-controlled publishing
                </p>

                <p className="mt-1 text-[11px] leading-5 text-muted">
                  Only project owners can publish recruitment for their
                  projects.
                </p>
              </div>
            </div>
          </div>

          <Link
            to="/projects/new"
            className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 px-6 text-sm font-bold text-white shadow-lg shadow-blue-950/20 transition-all hover:-translate-y-0.5 hover:brightness-110"
          >
            <Plus size={17} />
            Create a project
            <ArrowRight size={16} />
          </Link>

          <div>
            <Link
              to="/recruitments"
              className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-muted transition-colors hover:text-heading"
            >
              <ArrowLeft size={13} />
              Back to recruitments
            </Link>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="workspace-create-recruitment mx-auto max-w-7xl space-y-7">
      <Link
        to="/recruitments"
        className="group inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-heading"
      >
        <ArrowLeft
          size={16}
          className="transition-transform group-hover:-translate-x-1"
        />
        Back to recruitments
      </Link>

      <header className="relative isolate overflow-hidden rounded-[28px] border border-border bg-surface p-6 shadow-xl shadow-black/[0.05] sm:p-8 lg:p-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 -z-10 h-80 w-80 rounded-full bg-violet-500/15 blur-[100px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 left-1/3 -z-10 h-64 w-64 rounded-full bg-cyan-400/[0.08] blur-[90px]"
        />

        <div className="relative flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-500/20 bg-brand-500/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-brand-400">
              <Megaphone size={13} />
              Community opportunity
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-heading sm:text-4xl lg:text-[42px]">
              Find the people who
              <span className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-500 bg-clip-text text-transparent">
                bring your idea to life.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-muted sm:text-base">
              Publish a recruitment opportunity for your project. Tell
              developers what you're looking for and give them a clear reason to
              collaborate.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-border bg-background/55 p-4 backdrop-blur-sm lg:min-w-56">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/15 bg-cyan-400/10 text-cyan-400">
              <Users size={20} />
            </div>

            <div>
              <p className="text-sm font-bold text-heading">
                Public opportunity
              </p>

              <p className="mt-1 text-xs text-muted">Connect with developers</p>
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
                <BriefcaseBusiness size={20} />
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-brand-400">
                  Opportunity configuration
                </p>

                <h2 className="mt-1 text-xl font-bold text-heading">
                  Recruitment information
                </h2>

                <p className="mt-1.5 text-xs leading-5 text-muted">
                  Configure the project, public summary and required skills.
                </p>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              aria-busy={form.saving}
              className="space-y-7"
            >
              <RecruitmentFormFields
                formData={form.formData}
                errors={form.errors}
                projects={ownedProjects}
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
                    to="/recruitments"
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
                        Publishing opportunity...
                      </>
                    ) : (
                      <>
                        <Megaphone size={17} />
                        Publish recruitment
                        <ArrowRight
                          size={16}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </>
                    )}
                  </button>
                </div>

                <p className="mt-4 text-center text-[11px] leading-5 text-muted">
                  Review your public information before publishing.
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
                  Public preview
                </p>

                <h3 className="mt-1 text-base font-bold text-heading">
                  Opportunity card
                </h3>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand-500/20 bg-brand-500/10 text-brand-400">
                <Eye size={19} />
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-border-soft bg-background/55 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-brand-400">
                  <Sparkles size={12} />
                  Recruitment opportunity
                </span>

                <RecruitmentStatusBadge isOpen={form.formData.isOpen} />
              </div>

              <h4 className="mt-4 break-words text-base font-bold text-heading">
                {title.trim() || "Your recruitment title"}
              </h4>

              <div className="mt-3 flex items-center gap-2 rounded-lg border border-border-soft bg-surface/65 px-3 py-2">
                <BriefcaseBusiness
                  size={14}
                  className="shrink-0 text-brand-400"
                />

                <span className="truncate text-xs font-medium text-muted">
                  {selectedProject?.title || "Select a project"}
                </span>
              </div>

              <p className="mt-4 whitespace-pre-line break-words text-xs leading-6 text-muted">
                {summary.trim() ||
                  "Your public recruitment summary will appear here."}
              </p>

              <div className="mt-5 border-t border-border-soft pt-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-[0.13em] text-muted">
                    Required skills
                  </span>

                  <span className="text-[10px] font-semibold text-muted">
                    {previewSkills.length} added
                  </span>
                </div>

                {previewSkills.length > 0 ? (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {previewSkills.slice(0, 8).map((skill, index) => (
                      <span
                        key={`${skill}-${index}`}
                        className="max-w-full break-words rounded-lg border border-brand-500/20 bg-brand-500/[0.07] px-2.5 py-1.5 text-[10px] font-semibold text-brand-300"
                      >
                        {skill}
                      </span>
                    ))}

                    {previewSkills.length > 8 && (
                      <span className="rounded-lg border border-border px-2.5 py-1.5 text-[10px] text-muted">
                        +{previewSkills.length - 8}
                      </span>
                    )}
                  </div>
                ) : (
                  <p className="mt-2 text-xs text-muted">
                    Required technologies will appear here.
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
                This preview updates locally as you fill out the form. It does
                not publish your opportunity.
              </p>
            </div>
          </section>

          <section className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <ShieldCheck size={17} className="text-emerald-400" />

              <h3 className="text-sm font-bold text-heading">
                Privacy matters
              </h3>
            </div>

            <div className="mt-4 space-y-4">
              <PrivacyGuideline
                icon={LockKeyhole}
                title="Project description stays private"
                description="Your private project description is not used as the public recruitment summary."
              />

              <PrivacyGuideline
                icon={Eye}
                title="Public summary is visible"
                description="The recruitment title, public summary and required skills are intended for other developers."
              />

              <PrivacyGuideline
                icon={Users}
                title="Choose relevant skills"
                description="List the technologies that help developers understand the opportunity."
              />
            </div>
          </section>

          <div className="flex items-start gap-3 rounded-2xl border border-border-soft bg-background/40 p-4">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-400/15 bg-cyan-400/10 text-cyan-400">
              <CheckCircle2 size={17} />
            </div>

            <div>
              <p className="text-xs font-bold text-heading">
                Your project stays connected
              </p>

              <p className="mt-1 text-[11px] leading-5 text-muted">
                This recruitment will be associated with the project you select
                above.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function PrivacyGuideline({ icon: Icon, title, description }) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-muted">
        <Icon size={15} />
      </div>

      <div className="min-w-0">
        <p className="text-xs font-semibold text-heading">{title}</p>

        <p className="mt-1 text-[11px] leading-5 text-muted">{description}</p>
      </div>
    </div>
  );
}
