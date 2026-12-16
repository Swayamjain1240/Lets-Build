import {
  AlertCircle,
  ArrowLeft,
  Eye,
  RefreshCw,
  Save,
  ShieldCheck,
} from "lucide-react";

import { Link, Navigate, useNavigate, useParams } from "react-router-dom";

import RecruitmentFormFields from "../../components/recruitment/RecruitmentFormFields.jsx";
import RecruitmentDetailSkeleton from "../../components/recruitment/RecruitmentDetailSkeleton.jsx";

import useRecruitmentDetails from "../../hooks/useRecruitmentDetails.js";
import useRecruitmentForm from "../../hooks/useRecruitmentForm.js";
import useProjects from "../../hooks/useProjects.js";
import useAuth from "../../hooks/useAuth.js";

import { updateRecruitment } from "../../services/recruitmentService.js";

import { toRecruitmentForm } from "../../utils/recruitmentPayload.js";

const getId = (value) => {
  if (value == null) return "";

  if (typeof value === "string" || typeof value === "number") {
    return String(value);
  }

  return String(value._id || value.id || "");
};

export default function EditRecruitment() {
  const { id } = useParams();

  const { recruitment, loading, error, refresh } = useRecruitmentDetails(id);

  if (loading) {
    return <RecruitmentDetailSkeleton />;
  }

  if (error || !recruitment) {
    return (
      <section className="mx-auto max-w-3xl rounded-3xl border border-border bg-surface p-8 text-center sm:p-10">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/5 text-red-400">
          <AlertCircle size={22} />
        </div>

        <h1 className="mt-5 text-xl font-bold text-heading">
          Recruitment unavailable
        </h1>

        <p className="mt-2 text-sm leading-6 text-muted">
          {error || "The recruitment details could not be loaded."}
        </p>

        <div className="mt-6 flex flex-col-reverse justify-center gap-3 sm:flex-row">
          <Link
            to="/recruitments"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-5 py-2.5 text-sm font-semibold text-heading hover:bg-background"
          >
            <ArrowLeft size={16} />
            Back to recruitments
          </Link>

          <button
            type="button"
            onClick={refresh}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90"
          >
            <RefreshCw size={16} />
            Try again
          </button>
        </div>
      </section>
    );
  }

  return (
    <EditRecruitmentForm key={recruitment._id} recruitment={recruitment} />
  );
}

function EditRecruitmentForm({ recruitment }) {
  const navigate = useNavigate();

  const { user } = useAuth();

  const {
    projects,
    loading: projectsLoading,
    error: projectsError,
    refresh: refreshProjects,
  } = useProjects();

  const projectOwner =
    typeof recruitment.project === "object" ? recruitment.project?.owner : null;

  const isOwner = getId(projectOwner) === getId(user?._id);

  const currentProject =
    typeof recruitment.project === "object" ? recruitment.project : null;

  const ownedProjects = projects.filter(
    (project) => getId(project.owner) === getId(user?._id),
  );

  const selectedProjectExists = ownedProjects.some(
    (project) => getId(project._id) === getId(currentProject?._id),
  );

  const projectOptions = selectedProjectExists
    ? ownedProjects
    : [...(currentProject ? [currentProject] : []), ...ownedProjects];

  const form = useRecruitmentForm({
    initialValues: toRecruitmentForm(recruitment),

    saveRecruitment: (payload) => updateRecruitment(recruitment._id, payload),
  });

  if (!isOwner) {
    return <Navigate to={`/recruitments/${recruitment._id}`} replace />;
  }

  if (projectsLoading) {
    return <RecruitmentDetailSkeleton />;
  }

  const selectedProject = projectOptions.find(
    (project) => getId(project._id) === getId(form.formData.project),
  );

  const previewSkills = form.formData.requiredSkills
    .split(",")
    .map((skill) => skill.trim())
    .filter(Boolean);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const response = await form.submit();

    if (!response) return;

    navigate(`/recruitments/${recruitment._id}`, { replace: true });
  };

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <Link
        to={`/recruitments/${recruitment._id}`}
        className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-heading"
      >
        <ArrowLeft size={16} />
        Back to recruitment
      </Link>

      <header className="relative isolate overflow-hidden rounded-3xl border border-border bg-surface p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 -z-10 h-64 w-64 rounded-full bg-brand-500/10 blur-3xl"
        />

        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/20 bg-brand-500/5 px-3 py-1 text-xs font-semibold text-brand-400">
              <ShieldCheck size={14} />
              Owner settings
            </span>

            <h1 className="mt-4 text-2xl font-bold tracking-tight text-heading sm:text-3xl">
              Edit recruitment
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
              Update your collaboration opportunity. Changes will be reflected
              in the recruitment listing.
            </p>
          </div>

          <div className="shrink-0 rounded-2xl border border-border bg-background/60 px-4 py-3">
            <p className="text-xs text-muted">Current status</p>

            <p
              className={`mt-1 text-sm font-semibold ${
                recruitment.isOpen ? "text-emerald-400" : "text-muted"
              }`}
            >
              {recruitment.isOpen ? "Open for requests" : "Currently closed"}
            </p>
          </div>
        </div>
      </header>

      {projectsError && (
        <div
          role="alert"
          className="flex flex-col gap-3 rounded-2xl border border-red-500/20 bg-red-500/5 p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-3 text-sm text-red-400">
            <AlertCircle size={18} className="mt-0.5 shrink-0" />

            <p className="leading-6">
              Unable to load your project list. You can retry before changing
              the associated project.
            </p>
          </div>

          <button
            type="button"
            onClick={refreshProjects}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-red-500/20 px-4 py-2 text-sm font-semibold text-red-400 hover:bg-red-500/5"
          >
            <RefreshCw size={15} />
            Retry
          </button>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(280px,0.8fr)]"
      >
        <section className="rounded-3xl border border-border bg-surface p-6 sm:p-7">
          <div className="border-b border-border-soft pb-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-400">
              Recruitment information
            </p>

            <h2 className="mt-1 text-lg font-semibold text-heading">
              Opportunity details
            </h2>

            <p className="mt-2 text-sm leading-6 text-muted">
              Keep the information clear and relevant to developers who may want
              to contribute.
            </p>
          </div>

          <div className="mt-6">
            <RecruitmentFormFields
              formData={form.formData}
              errors={form.errors}
              projects={projectOptions}
              onChange={form.change}
              disabled={form.saving}
            />
          </div>

          {form.formError && (
            <div
              role="alert"
              className="mt-6 flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-400"
            >
              <AlertCircle size={18} className="mt-0.5 shrink-0" />

              <p className="leading-6">{form.formError}</p>
            </div>
          )}

          <div className="mt-8 flex flex-col-reverse gap-3 border-t border-border-soft pt-6 sm:flex-row sm:justify-end">
            <Link
              to={`/recruitments/${recruitment._id}`}
              className="inline-flex items-center justify-center rounded-xl border border-border px-5 py-3 text-sm font-semibold text-heading transition-colors hover:bg-background"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={form.saving}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-3 text-sm font-semibold text-white transition-all hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Save size={17} />

              {form.saving ? "Saving changes..." : "Save changes"}
            </button>
          </div>
        </section>

        <aside className="space-y-4 lg:sticky lg:top-6">
          <section className="overflow-hidden rounded-3xl border border-border bg-surface">
            <div className="flex items-center gap-3 border-b border-border-soft px-5 py-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-brand-500/20 bg-brand-500/10 text-brand-400">
                <Eye size={18} />
              </div>

              <div>
                <h2 className="text-sm font-semibold text-heading">
                  Live preview
                </h2>

                <p className="text-xs text-muted">
                  Based on your current edits
                </p>
              </div>
            </div>

            <div className="p-5">
              <span
                className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${
                  form.formData.isOpen
                    ? "border-emerald-500/20 bg-emerald-500/5 text-emerald-400"
                    : "border-border bg-background text-muted"
                }`}
              >
                {form.formData.isOpen ? "Open" : "Closed"}
              </span>

              <h3 className="mt-4 break-words text-lg font-bold leading-snug text-heading">
                {form.formData.title.trim() || "Your recruitment title"}
              </h3>

              <p className="mt-2 text-xs text-muted">
                {selectedProject?.title || "Select an associated project"}
              </p>

              <div className="mt-5 border-t border-border-soft pt-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                  Summary
                </p>

                <p className="mt-2 whitespace-pre-line text-sm leading-6 text-muted">
                  {form.formData.publicSummary.trim() ||
                    "Your public opportunity summary will appear here."}
                </p>
              </div>

              <div className="mt-5 border-t border-border-soft pt-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                  Required skills
                </p>

                {previewSkills.length > 0 ? (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {previewSkills.map((skill, index) => (
                      <span
                        key={`${skill}-${index}`}
                        className="max-w-full break-words rounded-lg border border-brand-500/15 bg-brand-500/5 px-2.5 py-1 text-xs font-medium text-brand-400"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="mt-2 text-sm text-muted">
                    No skills added yet.
                  </p>
                )}
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-border-soft bg-surface-soft/50 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-heading">
              <ShieldCheck size={17} className="text-brand-400" />
              Public information
            </div>

            <p className="mt-2 text-xs leading-5 text-muted">
              Only the recruitment details are displayed publicly. Your
              project's private description and internal workspace information
              remain separate.
            </p>
          </section>
        </aside>
      </form>
    </div>
  );
}
