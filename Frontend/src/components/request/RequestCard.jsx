import {
  ArrowUpRight,
  CalendarDays,
  FolderKanban,
  Mail,
  MessageSquareText,
  Send,
} from "lucide-react";

import { Link } from "react-router-dom";

import Avatar from "../user/Avatar.jsx";
import RequestStatusBadge from "./RequestStatusBadge.jsx";

const getPerson = (request, mode) => {
  return mode === "sent" ? request.receiver : request.sender;
};

const getTypeLabel = (type) => {
  const normalized = String(type || "").toUpperCase();

  if (normalized === "JOIN_REQUEST") {
    return "Join request";
  }

  if (normalized === "INVITATION") {
    return "Project invitation";
  }

  return "Request";
};

const formatDate = (value) => {
  if (!value) return "Date unavailable";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Date unavailable";
  }

  return new Intl.DateTimeFormat(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
};

export default function RequestCard({ request, mode = "received", children }) {
  if (!request) return null;

  const person = getPerson(request, mode);

  const project = typeof request.project === "object" ? request.project : null;

  const isSent = mode === "sent";

  const Icon = isSent ? Send : Mail;

  const personName = person?.name || "Developer";

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-500/25">
      <div className="flex items-start gap-3 p-5 sm:p-6">
        <Avatar src={person?.profilePicture} name={personName} size="lg" />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            {person?._id ? (
              <Link
                to={`/developers/${person._id}`}
                className="break-words text-sm font-bold text-heading transition-colors hover:text-brand-400"
              >
                {personName}
              </Link>
            ) : (
              <p className="break-words text-sm font-bold text-heading">
                {personName}
              </p>
            )}

            <RequestStatusBadge status={request.status} />
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted">
            <Icon size={14} />

            <span>{getTypeLabel(request.type)}</span>

            <span aria-hidden="true">·</span>

            <span>{isSent ? "Sent by you" : "Received by you"}</span>
          </div>
        </div>
      </div>

      {project?.title && (
        <div className="mx-5 flex items-start gap-3 rounded-xl border border-border-soft bg-background/60 p-3 sm:mx-6">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-brand-500/15 bg-brand-500/5 text-brand-400">
            <FolderKanban size={17} />
          </div>

          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-muted">
              Associated project
            </p>

            <p className="mt-1 break-words text-sm font-semibold text-heading">
              {project.title}
            </p>
          </div>
        </div>
      )}

      <div className="flex-1 px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wide text-muted">
          <MessageSquareText size={14} />
          Message
        </div>

        {request.message ? (
          <p className="mt-2 whitespace-pre-line break-words rounded-xl bg-background/50 p-3 text-sm leading-6 text-muted">
            {request.message}
          </p>
        ) : (
          <p className="mt-2 text-sm italic text-muted">No message included.</p>
        )}
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-border-soft bg-background/30 px-5 py-4 sm:px-6">
        <span className="inline-flex items-center gap-1.5 text-xs text-muted">
          <CalendarDays size={14} />

          {formatDate(request.createdAt)}
        </span>

        {person?._id ? (
          <Link
            to={`/developers/${person._id}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-heading transition-colors hover:text-brand-400"
          >
            View profile
            <ArrowUpRight
              size={14}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        ) : (
          <span />
        )}
      </footer>

      {children && (
        <div className="flex items-center justify-end border-t border-border-soft px-5 py-4 sm:px-6">
          {children}
        </div>
      )}
    </article>
  );
}
