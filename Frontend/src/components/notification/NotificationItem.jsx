import {
  Bell,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  UserPlus,
  XCircle,
} from "lucide-react";

import { useState } from "react";

import { useNavigate } from "react-router-dom";

import Avatar from "../user/Avatar.jsx";

const getMeta = (type) => {
  const value = String(type || "").toUpperCase();

  switch (value) {
    case "JOIN_REQUEST_RECEIVED":
      return {
        Icon: UserPlus,
        category: "Join request",
        text: "requested to join your project",
        accent: "text-brand-400",
        iconBackground: "border-brand-500/20 bg-brand-500/10",
        action: "View request",
      };

    case "INVITATION_RECEIVED":
      return {
        Icon: UserPlus,
        category: "Project invitation",
        text: "invited you to collaborate on a project",
        accent: "text-cyan-400",
        iconBackground: "border-cyan-400/20 bg-cyan-400/10",
        action: "View invitation",
      };

    case "REQUEST_ACCEPTED":
      return {
        Icon: CheckCircle2,
        category: "Request update",
        text: "accepted your request",
        accent: "text-emerald-400",
        iconBackground: "border-emerald-500/20 bg-emerald-500/10",
        action: "View request",
      };

    case "REQUEST_REJECTED":
      return {
        Icon: XCircle,
        category: "Request update",
        text: "rejected your request",
        accent: "text-red-400",
        iconBackground: "border-red-500/20 bg-red-500/10",
        action: "View request",
      };

    case "NEW_MESSAGE":
      return {
        Icon: MessageCircle,
        category: "New message",
        text: "sent you a message",
        accent: "text-violet-400",
        iconBackground: "border-violet-400/20 bg-violet-400/10",
        action: "Open conversation",
      };

    default:
      return {
        Icon: Bell,
        category: "Notification",
        text: "sent you a notification",
        accent: "text-brand-400",
        iconBackground: "border-brand-500/20 bg-brand-500/10",
        action: "View activity",
      };
  }
};

const formatDate = (value) => {
  if (!value) return "Date unavailable";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Date unavailable";
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
};

const getId = (value) => {
  if (!value) return "";

  if (typeof value === "object") {
    return String(value._id || value.id || "");
  }

  return String(value);
};

export default function NotificationItem({ notification, onRead }) {
  const navigate = useNavigate();

  const [opening, setOpening] = useState(false);

  if (!notification) {
    return null;
  }

  const sender =
    typeof notification.sender === "object" ? notification.sender : null;

  const project =
    typeof notification.project === "object" ? notification.project : null;

  const conversationId = getId(notification.conversation);

  const requestId = getId(notification.request);
  const projectId = getId(project?._id);

  const senderName = sender?.name || "Someone";

  const isRead = Boolean(notification.isRead);

  const { Icon, category, text, accent, iconBackground, action } = getMeta(
    notification.type,
  );

  const handleOpen = async () => {
    if (opening) return;

    setOpening(true);

    try {
      if (!isRead) {
        try {
          await onRead?.(notification._id);
        } catch {
          // Continue to the related activity even if marking as read fails.
        }
      }

      const type = String(notification.type || "").toUpperCase();

      if (type === "NEW_MESSAGE" && conversationId) {
        navigate(`/messages/${conversationId}`);
        return;
      }

      if (requestId) {
        navigate("/requests");
        return;
      }

      if (projectId) {
        navigate(`/projects/${projectId}`);
      }
    } finally {
      setOpening(false);
    }
  };

  return (
    <article
      className={`group relative overflow-hidden rounded-2xl border transition-all duration-200 hover:border-brand-500/25 ${
        isRead
          ? "border-border bg-surface"
          : "border-brand-500/20 bg-brand-500/[0.035]"
      }`}
    >
      {!isRead && (
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-0.5 bg-brand-500"
        />
      )}

      <div className="flex items-start gap-3 p-4 sm:gap-4 sm:p-5">
        <Avatar
          src={sender?.profilePicture}
          name={senderName}
          size="md"
          className="h-11 w-11 text-xs sm:h-12 sm:w-12"
        />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold ${iconBackground} ${accent}`}
            >
              <Icon size={12} />
              {category}
            </span>

            {!isRead && (
              <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-brand-400">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-brand-400"
                />
                New
              </span>
            )}
          </div>

          <p className="mt-3 break-words text-sm leading-6 text-muted">
            <span className="font-semibold text-heading">{senderName}</span>{" "}
            {text}.
          </p>

          {project?.title && (
            <div className="mt-3 inline-flex max-w-full items-center gap-2 rounded-lg border border-border-soft bg-background/60 px-3 py-2">
              <span className="text-[10px] font-semibold uppercase tracking-wide text-muted">
                Project
              </span>

              <span className="truncate text-xs font-semibold text-heading">
                {project.title}
              </span>
            </div>
          )}

          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted">
            <span>{formatDate(notification.createdAt)}</span>

            {isRead && (
              <>
                <span aria-hidden="true">·</span>
                <span>Read</span>
              </>
            )}
          </div>
        </div>

        {!isRead && (
          <span
            aria-label="Unread notification"
            className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-500 ring-4 ring-brand-500/10"
          />
        )}
      </div>

      <footer className="flex justify-end border-t border-border-soft bg-background/30 px-4 py-3 sm:px-5">
        <button
          type="button"
          onClick={handleOpen}
          disabled={opening}
          className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-heading transition-colors hover:bg-surface hover:text-brand-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {opening ? "Opening..." : action}

          <ExternalLink size={14} />
        </button>
      </footer>
    </article>
  );
}
