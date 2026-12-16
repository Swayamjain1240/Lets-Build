import { Check, CheckCheck } from "lucide-react";

import { formatChatTime, getEntityId } from "../../utils/chatUtils.js";

export default function MessageBubble({ message, currentUserId }) {
  if (!message) return null;

  const senderId = getEntityId(message.sender);
  const isMine = senderId === getEntityId(currentUserId);

  const sender = typeof message.sender === "object" ? message.sender : null;

  const senderName = sender?.name || "Developer";

  const messageTime = formatChatTime(message.createdAt);

  const accessibleLabel = isMine
    ? `You, ${messageTime || "time unavailable"}`
    : `${senderName}, ${messageTime || "time unavailable"}`;

  return (
    <div className={`flex w-full ${isMine ? "justify-end" : "justify-start"}`}>
      <article
        aria-label={accessibleLabel}
        className={`flex max-w-[88%] flex-col sm:max-w-[75%] lg:max-w-[68%] ${
          isMine ? "items-end" : "items-start"
        }`}
      >
        {!isMine && sender?.name && (
          <p className="mb-1.5 ml-1 text-[10px] font-semibold text-brand-400">
            {sender.name}
          </p>
        )}

        <div
          className={`min-w-0 rounded-2xl px-4 py-3 shadow-sm ${
            isMine
              ? "rounded-br-md bg-brand-500 text-white shadow-brand-500/10"
              : "rounded-bl-md border border-border bg-surface text-heading"
          }`}
        >
          <p className="break-words whitespace-pre-wrap text-sm leading-6">
            {message.content}
          </p>

          <div
            className={`mt-2 flex items-center justify-end gap-1.5 ${
              isMine ? "text-white/70" : "text-muted"
            }`}
          >
            {messageTime && (
              <time
                dateTime={message.createdAt}
                className="text-[10px] tabular-nums"
              >
                {messageTime}
              </time>
            )}

            {isMine && (
              <span aria-label="Sent" title="Sent" className="inline-flex">
                {message._id ? <CheckCheck size={12} /> : <Check size={12} />}
              </span>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}
