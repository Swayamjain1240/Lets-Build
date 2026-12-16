import { RefreshCw } from "lucide-react";

import ConversationItem from "./ConversationItem.jsx";
import ConversationSkeleton from "./ConversationSkeleton.jsx";
import ConversationEmptyState from "./ConversationEmptyState.jsx";

export default function ConversationList({
  conversations = [],
  loading = false,
  error = "",
  currentUserId,
  activeConversationId = "",
  onRetry,
  searchActive = false,
  onClearSearch,
}) {
  if (loading) {
    return <ConversationSkeleton items={6} />;
  }

  if (error) {
    return (
      <section
        role="alert"
        className="flex min-h-72 flex-col items-center justify-center px-6 py-8 text-center"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-red-500/20 bg-red-500/5 text-red-400">
          <RefreshCw size={20} />
        </div>

        <h3 className="mt-4 text-sm font-semibold text-heading">
          Couldn't load conversations
        </h3>

        <p className="mt-2 max-w-xs text-xs leading-5 text-muted">{error}</p>

        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="mt-4 inline-flex min-h-9 items-center gap-2 rounded-xl border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-heading transition-colors hover:border-brand-500/30 hover:bg-surface-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
          >
            <RefreshCw size={14} />
            Try again
          </button>
        )}
      </section>
    );
  }

  if (conversations.length === 0) {
    return (
      <ConversationEmptyState
        type={searchActive ? "search" : "list"}
        onClear={onClearSearch}
      />
    );
  }

  return (
    <div className="space-y-1 p-2">
      {conversations.map((conversation) => (
        <ConversationItem
          key={conversation._id}
          conversation={conversation}
          currentUserId={currentUserId}
          active={conversation._id === activeConversationId}
        />
      ))}
    </div>
  );
}
