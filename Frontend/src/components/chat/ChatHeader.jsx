import { ArrowLeft, ExternalLink, FolderKanban, UserRound } from "lucide-react";

import { Link } from "react-router-dom";

import Avatar from "../user/Avatar.jsx";

import { getOtherParticipant } from "../../utils/chatUtils.js";

export default function ChatHeader({
  conversation,
  currentUserId,
  connected = false,
}) {
  const otherUser = getOtherParticipant(conversation, currentUserId);

  const project =
    typeof conversation?.project === "object" ? conversation.project : null;

  const otherUserName = otherUser?.name || "Developer";

  return (
    <header className="relative z-10 flex min-h-[76px] items-center justify-between gap-3 border-b border-border bg-surface px-3 py-3 sm:px-5">
      <div className="flex min-w-0 items-center gap-3">
        <Link
          to="/messages"
          aria-label="Back to conversations"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-muted transition-colors hover:bg-surface-soft hover:text-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 lg:hidden"
        >
          <ArrowLeft size={18} />
        </Link>

        <Avatar
          src={otherUser?.profilePicture}
          name={otherUserName}
          size="md"
          className="h-11 w-11 ring-2 ring-border"
        />

        <div className="min-w-0">
          <h2 className="truncate text-sm font-bold text-heading sm:text-base">
            {otherUserName}
          </h2>

          <div
            className="mt-1 flex items-center gap-2"
            role="status"
            aria-live="polite"
          >
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                connected ? "bg-emerald-400" : "bg-amber-400"
              }`}
            />

            <span className="truncate text-[10px] font-medium text-muted">
              {connected
                ? "Realtime connected"
                : "Reconnecting to live updates..."}
            </span>
          </div>

          {project?.title && (
            <div className="mt-1 flex min-w-0 items-center gap-1.5">
              <FolderKanban size={11} className="shrink-0 text-brand-400" />

              <span className="truncate text-[10px] text-muted">
                {project.title}
              </span>
            </div>
          )}
        </div>
      </div>

      {otherUser?._id && (
        <Link
          to={`/developers/${otherUser._id}`}
          aria-label={`View ${otherUserName}'s profile`}
          title="View developer profile"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border bg-background text-muted transition-colors hover:border-brand-500/30 hover:bg-surface-soft hover:text-brand-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
        >
          <UserRound size={17} />
          <span className="sr-only">
            <ExternalLink size={1} />
          </span>
        </Link>
      )}
    </header>
  );
}
