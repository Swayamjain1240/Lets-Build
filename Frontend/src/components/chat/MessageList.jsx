import { AlertCircle, MessageCircle, RefreshCw, Sparkles } from "lucide-react";

import MessageBubble from "./MessageBubble.jsx";
import ChatSkeleton from "./ChatSkeleton.jsx";

const getDayLabel = (value) => {
  if (!value) return "Earlier";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Earlier";
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  const messageDay = new Date(date);
  messageDay.setHours(0, 0, 0, 0);

  if (messageDay.getTime() === today.getTime()) {
    return "Today";
  }

  if (messageDay.getTime() === yesterday.getTime()) {
    return "Yesterday";
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
};

const groupMessagesByDay = (messages) => {
  const groups = [];

  messages.forEach((message) => {
    const label = getDayLabel(message.createdAt);
    const lastGroup = groups[groups.length - 1];

    if (lastGroup?.label === label) {
      lastGroup.messages.push(message);
    } else {
      groups.push({
        label,
        messages: [message],
      });
    }
  });

  return groups;
};

export default function MessageList({
  messages = [],
  loading = false,
  error = "",
  currentUserId,
  onRetry,
}) {
  if (loading) {
    return <ChatSkeleton />;
  }

  if (error) {
    return (
      <section
        role="alert"
        className="flex h-full min-h-80 flex-col items-center justify-center px-6 py-10 text-center"
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/5 text-red-400">
          <AlertCircle size={24} />
        </div>

        <h3 className="mt-5 text-base font-bold text-heading">
          Unable to load messages
        </h3>

        <p className="mt-2 max-w-sm text-sm leading-6 text-muted">{error}</p>

        <button
          type="button"
          onClick={onRetry}
          className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-heading transition-colors hover:border-brand-500/30 hover:bg-surface-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
        >
          <RefreshCw size={15} />
          Try again
        </button>
      </section>
    );
  }

  if (messages.length === 0) {
    return (
      <section className="flex h-full min-h-80 flex-col items-center justify-center px-6 py-10 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-brand-500/15 bg-brand-500/[0.06] text-brand-400">
          <MessageCircle size={25} />
        </div>

        <p className="mt-5 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-brand-400">
          <Sparkles size={12} />
          New conversation
        </p>

        <h3 className="mt-2 text-lg font-bold text-heading">
          Start the conversation
        </h3>

        <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
          Send a message to introduce yourself, discuss the project, or start
          planning your collaboration.
        </p>
      </section>
    );
  }

  const groups = groupMessagesByDay(messages);

  return (
    <div
      role="log"
      aria-label="Conversation messages"
      aria-live="polite"
      aria-relevant="additions"
      className="mx-auto w-full max-w-4xl space-y-6 px-3 py-6 sm:px-5 sm:py-7"
    >
      {groups.map((group, groupIndex) => (
        <section
          key={`${group.label}-${group.messages[0]?._id || groupIndex}`}
          aria-label={`${group.label} messages`}
          className="space-y-4"
        >
          <div className="flex items-center gap-3 py-1">
            <div className="h-px flex-1 bg-border-soft" />

            <span className="rounded-full border border-border bg-surface px-3 py-1 text-[10px] font-semibold text-muted">
              {group.label}
            </span>

            <div className="h-px flex-1 bg-border-soft" />
          </div>

          <div className="space-y-4">
            {group.messages.map((message) => (
              <MessageBubble
                key={message._id}
                message={message}
                currentUserId={currentUserId}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
