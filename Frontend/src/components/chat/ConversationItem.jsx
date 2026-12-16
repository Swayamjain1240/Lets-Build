import { ArrowUpRight, FolderKanban, MessageCircle } from "lucide-react";

import { Link } from "react-router-dom";

import Avatar from "../user/Avatar.jsx";

import {
  formatConversationDate,
  getOtherParticipant,
} from "../../utils/chatUtils.js";

export default function ConversationItem({
  conversation,
  currentUserId,
  active = false,
}) {
  if (!conversation?._id) {
    return null;
  }

  const otherUser = getOtherParticipant(conversation, currentUserId);

  const lastMessage =
    typeof conversation.lastMessage === "object"
      ? conversation.lastMessage
      : null;

  const project =
    typeof conversation.project === "object" ? conversation.project : null;

  const timestamp =
    lastMessage?.createdAt || conversation.updatedAt || conversation.createdAt;

  const otherUserName = otherUser?.name || "Developer";

  const previewText = lastMessage?.content?.trim() || "Start a conversation";

  const formattedDate = formatConversationDate(timestamp);

  return (
    <Link
      to={`/messages/${conversation._id}`}
      aria-current={active ? "page" : undefined}
      aria-label={`Open conversation with ${otherUserName}`}
      className={`group relative block overflow-hidden rounded-xl border p-3.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 ${
        active
          ? "border-brand-500/25 bg-brand-500/[0.07]"
          : "border-transparent hover:border-border hover:bg-surface"
      }`}
    >
      {active && (
        <span
          aria-hidden="true"
          className="absolute inset-y-3 left-0 w-0.5 rounded-full bg-brand-500"
        />
      )}

      <div className="flex min-w-0 items-start gap-3">
        <Avatar
          src={otherUser?.profilePicture}
          name={otherUserName}
          size="md"
          className="h-11 w-11"
        />

        <div className="min-w-0 flex-1">
          <div className="flex min-w-0 items-start justify-between gap-2">
            <h3 className="truncate text-sm font-semibold text-heading">
              {otherUserName}
            </h3>

            {formattedDate && (
              <time
                dateTime={timestamp}
                className="shrink-0 pt-0.5 text-[10px] tabular-nums text-muted"
              >
                {formattedDate}
              </time>
            )}
          </div>

          <p
            className={`mt-1 line-clamp-2 break-words text-xs leading-5 ${
              lastMessage?.content ? "text-muted" : "italic text-muted/80"
            }`}
          >
            {previewText}
          </p>

          {project?.title && (
            <div className="mt-2.5 flex min-w-0 items-center gap-1.5">
              <FolderKanban size={12} className="shrink-0 text-brand-400" />

              <span className="truncate text-[10px] font-medium text-muted">
                {project.title}
              </span>
            </div>
          )}
        </div>

        <ArrowUpRight
          size={14}
          aria-hidden="true"
          className={`mt-0.5 shrink-0 transition-all ${
            active
              ? "text-brand-400"
              : "text-muted opacity-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
          }`}
        />
      </div>

      {!project?.title && !lastMessage?.content && (
        <div className="mt-2 flex items-center gap-1.5 pl-14 text-[10px] text-muted">
          <MessageCircle size={11} />
          <span>New conversation</span>
        </div>
      )}
    </Link>
  );
}
