import {
  CalendarDays,
  Crown,
  FolderKanban,
  Pencil,
  ShieldCheck,
  Trash2,
  UserRound,
} from "lucide-react";

import { Link } from "react-router-dom";

import Avatar from "../user/Avatar.jsx";
import ProjectStatusBadge from "./ProjectStatusBadge.jsx";

const formatDate = (value) => {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

export default function ProjectHeader({
  project,
  isOwner = false,
  deleting = false,
  onDelete,
}) {
  const owner = typeof project?.owner === "object" ? project.owner : null;

  const ownerName = owner?.name || "Project Owner";

  const createdDate = formatDate(project?.createdAt);

  return (
    <section className="relative isolate overflow-hidden rounded-[28px] border border-border bg-surface shadow-2xl shadow-black/10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-36 -z-10 h-96 w-96 rounded-full bg-violet-500/15 blur-[100px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/3 -z-10 h-72 w-72 rounded-full bg-cyan-400/[0.07] blur-[90px]"
      />

      <div className="h-1 w-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-600" />

      <div className="relative p-5 sm:p-7 lg:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-500/20 bg-brand-500/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-brand-400">
            <FolderKanban size={12} />
            Project workspace
          </span>

          <ProjectStatusBadge status={project.status} />

          {isOwner ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1.5 text-[10px] font-semibold text-amber-400">
              <Crown size={12} />
              Owner
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1.5 text-[10px] font-semibold text-cyan-400">
              <ShieldCheck size={12} />
              Collaborator
            </span>
          )}
        </div>

        <div className="mt-6 flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
              {isOwner
                ? "Your private workspace"
                : "Shared collaboration workspace"}
            </p>

            <h1 className="mt-3 max-w-4xl break-words text-3xl font-extrabold leading-tight tracking-tight text-heading sm:text-4xl lg:text-[42px]">
              {project.title || "Untitled project"}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
              {!isOwner && owner && (
                <div className="flex min-w-0 items-center gap-2.5">
                  <Avatar
                    src={owner.profilePicture}
                    name={ownerName}
                    size="sm"
                  />

                  <div className="min-w-0">
                    <p className="text-[10px] font-medium uppercase tracking-wide text-muted">
                      Project owner
                    </p>

                    <p className="truncate text-xs font-semibold text-heading">
                      {ownerName}
                    </p>
                  </div>
                </div>
              )}

              {isOwner && (
                <div className="flex items-center gap-2 text-xs text-muted">
                  <Crown size={15} className="text-amber-400" />
                  You own this project
                </div>
              )}

              {createdDate && (
                <div className="flex items-center gap-2 text-xs text-muted">
                  <CalendarDays size={15} className="text-brand-400" />
                  Created {createdDate}
                </div>
              )}
            </div>
          </div>

          {isOwner && (
            <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row xl:shrink-0">
              <Link
                to={`/projects/${project._id}/edit`}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-background/70 px-4 text-sm font-semibold text-heading transition-all hover:border-brand-500/35 hover:bg-brand-500/5"
              >
                <Pencil size={16} />
                Edit project
              </Link>

              <button
                type="button"
                onClick={onDelete}
                disabled={deleting}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-red-500/20 bg-red-500/[0.04] px-4 text-sm font-semibold text-red-400 transition-colors hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Trash2 size={16} />
                {deleting ? "Deleting..." : "Delete project"}
              </button>
            </div>
          )}
        </div>

        {!isOwner && !owner && (
          <div className="mt-5 flex items-center gap-2 text-xs text-muted">
            <UserRound size={14} />
            Project owner information is unavailable.
          </div>
        )}
      </div>
    </section>
  );
}
