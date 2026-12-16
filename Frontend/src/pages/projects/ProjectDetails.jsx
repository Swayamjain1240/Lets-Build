import {
  AlertTriangle,
  ArrowLeft,
  FolderKanban,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";

import { Link, useNavigate, useParams } from "react-router-dom";

import { useState } from "react";

import ProjectHeader from "../../components/project/ProjectHeader.jsx";
import ProjectOverview from "../../components/project/ProjectOverview.jsx";
import ProjectTeam from "../../components/project/ProjectTeam.jsx";
import ProjectDetailSkeleton from "../../components/project/ProjectDetailSkeleton.jsx";

import useProjectDetails from "../../hooks/useProjectDetails.js";
import useAuth from "../../hooks/useAuth.js";

import {
  deleteProject,
  removeProjectMember,
} from "../../services/projectService.js";

const getId = (value) => {
  if (!value) return "";

  const actualValue = value.user || value;

  return String(actualValue?._id || actualValue?.id || actualValue || "");
};

export default function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { user } = useAuth();

  const { project, loading, error, refresh } = useProjectDetails(id);

  const [deleting, setDeleting] = useState(false);

  const [removingMemberId, setRemovingMemberId] = useState("");

  const [actionError, setActionError] = useState("");

  if (loading) {
    return <ProjectDetailSkeleton />;
  }

  if (error || !project) {
    return (
      <div className="mx-auto flex min-h-[65vh] max-w-2xl items-center justify-center">
        <section className="w-full rounded-[26px] border border-border bg-surface p-7 text-center shadow-2xl shadow-black/10 sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-brand-500/20 bg-brand-500/10 text-brand-400">
            <FolderKanban size={27} />
          </div>

          <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.17em] text-brand-400">
            Project workspace
          </p>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-heading">
            Project unavailable
          </h1>

          <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-muted">
            {error || "Project could not be found."}
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              to="/projects"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border px-4 text-sm font-semibold text-heading transition-colors hover:bg-surface-hover"
            >
              <ArrowLeft size={16} />
              Back to projects
            </Link>

            <button
              type="button"
              onClick={refresh}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand-500 px-4 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:brightness-110"
            >
              <RefreshCw size={16} />
              Try again
            </button>
          </div>
        </section>
      </div>
    );
  }

  const isOwner = getId(project.owner) === getId(user);

  const handleDelete = async () => {
    if (deleting) return;

    const confirmed = window.confirm(
      `Delete "${project.title}"? This action cannot be undone.`,
    );

    if (!confirmed) return;

    setDeleting(true);
    setActionError("");

    try {
      await deleteProject(project._id);

      navigate("/projects", {
        replace: true,
      });
    } catch (err) {
      setActionError(
        err.response?.data?.message || "Unable to delete project.",
      );
    } finally {
      setDeleting(false);
    }
  };

  const handleRemoveMember = async (member) => {
    const memberId = getId(member);

    if (!memberId) return;

    const confirmed = window.confirm(
      `Remove ${member.name || "this member"} from the project?`,
    );

    if (!confirmed) return;

    setRemovingMemberId(memberId);
    setActionError("");

    try {
      await removeProjectMember(project._id, memberId);

      await refresh();
    } catch (err) {
      setActionError(
        err.response?.data?.message || "Unable to remove team member.",
      );
    } finally {
      setRemovingMemberId("");
    }
  };

  return (
    <div className="workspace-project-details mx-auto max-w-7xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/projects"
          className="group inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-heading"
        >
          <ArrowLeft
            size={16}
            className="transition-transform group-hover:-translate-x-1"
          />
          All projects
        </Link>

        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3 py-1.5 text-[10px] font-semibold text-muted">
          <ShieldCheck size={13} className="text-emerald-400" />
          {isOwner ? "Owner workspace" : "Collaborator access"}
        </div>
      </div>

      <ProjectHeader
        project={project}
        isOwner={isOwner}
        deleting={deleting}
        onDelete={handleDelete}
      />

      {actionError && (
        <div
          role="alert"
          aria-live="assertive"
          className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-400"
        >
          <AlertTriangle size={17} className="mt-0.5 shrink-0" />

          <p className="leading-6">{actionError}</p>
        </div>
      )}

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.45fr)_minmax(300px,0.85fr)]">
        <ProjectOverview project={project} />

        <ProjectTeam
          project={project}
          isOwner={isOwner}
          removingMemberId={removingMemberId}
          onRemoveMember={handleRemoveMember}
        />
      </div>

      <footer className="flex flex-col gap-2 border-t border-border-soft pt-5 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
        <p className="text-xs text-muted">
          Your project workspace on Let's Build.
        </p>

        <Link
          to="/projects"
          className="text-xs font-semibold text-brand-400 transition-colors hover:text-brand-300"
        >
          Explore your other projects
        </Link>
      </footer>
    </div>
  );
}
