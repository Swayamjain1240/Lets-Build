import { Crown, LockKeyhole, UserPlus, Users } from "lucide-react";

import { Link } from "react-router-dom";

import TeamMemberCard from "./TeamMemberCard.jsx";

const getId = (value) => {
  if (!value) return "";

  const actualValue = value.user || value;

  return String(actualValue?._id || actualValue?.id || actualValue || "");
};

export default function ProjectTeam({
  project,
  isOwner = false,
  removingMemberId = "",
  onRemoveMember,
}) {
  const owner =
    typeof project.owner === "object"
      ? project.owner
      : {
          _id: project.owner,
          name: "Project Owner",
        };

  const ownerId = getId(owner);

  const rosterVisible = Array.isArray(project.teamMembers);

  const teamMembers = rosterVisible
    ? project.teamMembers.filter((member) => getId(member) !== ownerId)
    : [];

  const totalMembers = rosterVisible ? 1 + teamMembers.length : null;

  return (
    <section className="relative isolate min-w-0 overflow-hidden rounded-2xl border border-border bg-surface p-5 shadow-lg shadow-black/[0.04] sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-20 -z-10 h-48 w-48 rounded-full bg-violet-500/[0.08] blur-[60px]"
      />

      <div className="relative">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-500/20 bg-brand-500/10 text-brand-400">
                <Users size={19} />
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-brand-400">
                  Collaboration
                </p>

                <h2 className="mt-0.5 text-base font-bold text-heading">
                  Project team
                </h2>
              </div>
            </div>

            <p className="mt-3 text-xs text-muted">
              {rosterVisible
                ? `${totalMembers} ${totalMembers === 1 ? "member" : "members"} in this workspace`
                : "Project ownership"}
            </p>
          </div>

          {isOwner && (
            <Link
              to="/developers"
              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-brand-500/25 bg-brand-500/[0.06] px-3 text-xs font-semibold text-brand-400 transition-all hover:border-brand-500/45 hover:bg-brand-500/10"
            >
              <UserPlus size={15} />
              Find developers
            </Link>
          )}
        </div>

        <div className="mt-6 space-y-3">
          <div className="mb-3 flex items-center gap-2">
            <Crown size={14} className="text-amber-400" />

            <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
              Project owner
            </span>
          </div>

          <TeamMemberCard member={owner} isOwner />

          {rosterVisible ? (
            <>
              {teamMembers.length > 0 && (
                <div className="mb-3 mt-6 flex items-center gap-2">
                  <Users size={14} className="text-brand-400" />

                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                    Collaborators
                  </span>
                </div>
              )}

              {teamMembers.map((member) => {
                const memberId = getId(member);

                return (
                  <TeamMemberCard
                    key={memberId || member._id}
                    member={member}
                    canRemove={isOwner}
                    removing={removingMemberId === memberId}
                    onRemove={onRemoveMember}
                  />
                );
              })}

              {teamMembers.length === 0 && (
                <div className="rounded-xl border border-dashed border-border bg-background/40 px-4 py-6 text-center">
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-muted">
                    <Users size={19} />
                  </div>

                  <p className="mt-3 text-sm font-semibold text-heading">
                    Just getting started
                  </p>

                  <p className="mx-auto mt-1 max-w-xs text-xs leading-5 text-muted">
                    No additional collaborators have joined this project yet.
                  </p>

                  {isOwner && (
                    <Link
                      to="/developers"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-400 hover:text-brand-300"
                    >
                      Find your first collaborator
                      <UserPlus size={13} />
                    </Link>
                  )}
                </div>
              )}
            </>
          ) : (
            <div className="rounded-xl border border-border-soft bg-background/45 p-4">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-muted">
                  <LockKeyhole size={16} />
                </div>

                <div>
                  <p className="text-xs font-semibold text-heading">
                    Team roster is restricted
                  </p>

                  <p className="mt-1 text-xs leading-5 text-muted">
                    The full team roster is available to the project owner. You
                    can still view the project owner's profile above.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
