import { Crown, ExternalLink, ShieldCheck, Trash2 } from "lucide-react";

import { Link } from "react-router-dom";

import Avatar from "../user/Avatar.jsx";

export default function TeamMemberCard({
  member,
  isOwner = false,
  canRemove = false,
  removing = false,
  onRemove,
}) {
  if (!member) return null;

  const user = member.user || member;

  const role = isOwner ? "Project Owner" : member.role || "Member";

  const userId = user?._id || user?.id;

  const name = user?.name || "Developer";

  return (
    <article className="group flex min-w-0 flex-col gap-3 rounded-xl border border-border-soft bg-background/45 p-3.5 transition-all hover:border-brand-500/25 hover:bg-background/70 sm:flex-row sm:items-center sm:gap-3.5 sm:p-4">
      <Avatar
        src={user?.profilePicture}
        name={name}
        size="md"
        className="h-11 w-11 border border-border"
      />

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className="truncate text-sm font-bold text-heading">{name}</p>

          {isOwner && (
            <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/20 bg-amber-400/10 px-2 py-0.5 text-[9px] font-bold text-amber-400">
              <Crown size={10} />
              OWNER
            </span>
          )}
        </div>

        <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="text-[11px] font-medium text-muted">{role}</span>

          {user?.experience && (
            <>
              <span className="h-1 w-1 rounded-full bg-muted/50" />

              <span className="text-[11px] text-muted">{user.experience}</span>
            </>
          )}
        </div>

        {isOwner && (
          <div className="mt-2 inline-flex items-center gap-1 text-[10px] text-emerald-400">
            <ShieldCheck size={11} />
            Project administrator
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
        {userId && (
          <Link
            to={`/developers/${userId}`}
            aria-label={`View ${name}'s profile`}
            className="inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-border bg-surface px-3 text-[11px] font-semibold text-heading transition-colors hover:border-brand-500/30 hover:bg-brand-500/5 sm:flex-none"
          >
            Profile
            <ExternalLink size={12} />
          </Link>
        )}

        {canRemove && !isOwner && (
          <button
            type="button"
            onClick={() => onRemove?.(user)}
            disabled={removing}
            aria-label={`Remove ${name} from project`}
            className="inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-red-500/20 bg-red-500/[0.035] px-3 text-[11px] font-semibold text-red-400 transition-colors hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
          >
            <Trash2 size={13} />
            {removing ? "Removing..." : "Remove"}
          </button>
        )}
      </div>
    </article>
  );
}
