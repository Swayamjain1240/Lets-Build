import {
  ArrowRight,
  MessageSquare,
  RefreshCw,
  Search,
  Sparkles,
  X,
} from "lucide-react";

import { useMemo, useState } from "react";

import { Link, useParams } from "react-router-dom";

import ConversationList from "../../components/chat/ConversationList.jsx";
import ConversationEmptyState from "../../components/chat/ConversationEmptyState.jsx";
import ChatRoom from "../../components/chat/ChatRoom.jsx";

import useConversations from "../../hooks/useConversations.js";
import useConversationSocket from "../../hooks/useConversationSocket.js";
import useAuth from "../../hooks/useAuth.js";

import { getOtherParticipant } from "../../utils/chatUtils.js";

const normalizeText = (value = "") => String(value).toLowerCase().trim();

export default function Messages() {
  const { conversationId } = useParams();

  const { user } = useAuth();

  const {
    conversations,
    loading,
    error,
    refresh,
    upsertConversation,
    applyMessageToConversation,
  } = useConversations();

  const [search, setSearch] = useState("");

  useConversationSocket({
    onConversationUpdate: upsertConversation,
    onMessage: applyMessageToConversation,
  });

  const activeConversation = useMemo(
    () =>
      conversations.find(
        (conversation) => conversation._id === conversationId,
      ) || null,
    [conversations, conversationId],
  );

  const filteredConversations = useMemo(() => {
    const query = normalizeText(search);

    if (!query) {
      return conversations;
    }

    return conversations.filter((conversation) => {
      const otherUser = getOtherParticipant(conversation, user?._id);

      const lastMessage =
        typeof conversation.lastMessage === "object"
          ? conversation.lastMessage
          : null;

      const project =
        typeof conversation.project === "object" ? conversation.project : null;

      const searchableText = [
        otherUser?.name,
        lastMessage?.content,
        project?.title,
      ]
        .map(normalizeText)
        .join(" ");

      return searchableText.includes(query);
    });
  }, [conversations, search, user?._id]);

  const conversationMissing = Boolean(
    conversationId && !loading && !error && !activeConversation,
  );

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">
      {/* Page heading */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/20 bg-brand-500/5 px-3 py-1.5 text-xs font-semibold text-brand-400">
            <Sparkles size={14} />
            Developer communication
          </span>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-heading sm:text-4xl">
            Messages
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
            Keep conversations going, exchange ideas, and coordinate with
            developers you're building with.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {!loading && !error && (
            <div className="hidden rounded-xl border border-border bg-surface px-4 py-2.5 sm:block">
              <p className="text-lg font-bold tabular-nums text-heading">
                {conversations.length}
              </p>

              <p className="text-[10px] text-muted">Conversations</p>
            </div>
          )}

          <button
            type="button"
            onClick={refresh}
            disabled={loading}
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-heading transition-colors hover:border-brand-500/30 hover:bg-surface-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>
      </header>

      {/* Messaging workspace */}
      <section className="overflow-hidden rounded-3xl border border-border bg-background shadow-xl shadow-black/5">
        <div className="grid min-h-[660px] lg:grid-cols-[360px_minmax(0,1fr)]">
          {/* Conversation sidebar */}
          <aside
            className={`min-w-0 border-border lg:block lg:border-r ${
              conversationId ? "hidden" : "block"
            }`}
            aria-label="Conversation inbox"
          >
            <div className="flex h-full min-h-[620px] flex-col">
              {/* Sidebar header */}
              <div className="border-b border-border px-5 py-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-brand-500/15 bg-brand-500/10 text-brand-400">
                        <MessageSquare size={17} />
                      </div>

                      <h2 className="text-base font-bold text-heading">
                        Inbox
                      </h2>
                    </div>

                    <p className="mt-3 text-xs leading-5 text-muted">
                      Your recent developer conversations.
                    </p>
                  </div>

                  {!loading && !error && (
                    <span className="shrink-0 rounded-full border border-border bg-surface px-2.5 py-1 text-[10px] font-semibold tabular-nums text-muted">
                      {conversations.length}
                    </span>
                  )}
                </div>

                {/* Search */}
                <div className="relative mt-5">
                  <Search
                    size={16}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
                  />

                  <input
                    type="search"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search conversations..."
                    aria-label="Search conversations"
                    aria-controls="conversation-list"
                    autoComplete="off"
                    className="h-11 w-full rounded-xl border border-border bg-surface py-2.5 pl-10 pr-10 text-sm text-heading outline-none transition-colors placeholder:text-muted hover:border-brand-500/25 focus:border-brand-500/50 focus:ring-2 focus:ring-brand-500/10"
                  />

                  {search && (
                    <button
                      type="button"
                      onClick={() => setSearch("")}
                      aria-label="Clear conversation search"
                      className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-soft hover:text-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
                    >
                      <X size={15} />
                    </button>
                  )}
                </div>

                {!loading && !error && search.trim() && (
                  <p className="mt-3 text-[11px] text-muted">
                    {filteredConversations.length}{" "}
                    {filteredConversations.length === 1
                      ? "matching conversation"
                      : "matching conversations"}
                  </p>
                )}
              </div>

              {/* Conversation list */}
              <div
                id="conversation-list"
                className="min-h-0 flex-1 overflow-y-auto"
              >
                <ConversationList
                  conversations={filteredConversations}
                  loading={loading}
                  error={error}
                  currentUserId={user?._id}
                  activeConversationId={conversationId}
                  onRetry={refresh}
                  searchActive={Boolean(search.trim())}
                  onClearSearch={() => setSearch("")}
                />
              </div>

              {/* Sidebar footer */}
              {!loading && !error && conversations.length > 0 && (
                <div className="border-t border-border-soft px-5 py-3">
                  <p className="text-center text-[10px] leading-5 text-muted">
                    Conversations are ordered by recent activity.
                  </p>
                </div>
              )}
            </div>
          </aside>

          {/* Conversation detail / empty state */}
          <div
            className={`min-w-0 ${
              conversationId ? "block" : "hidden lg:block"
            }`}
          >
            {!conversationId ? (
              <ConversationEmptyState type="selection" />
            ) : loading ? (
              <div
                role="status"
                aria-label="Opening conversation"
                className="flex min-h-[620px] flex-col items-center justify-center px-6 text-center"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-brand-500/15 bg-brand-500/10 text-brand-400">
                  <RefreshCw size={23} className="animate-spin" />
                </div>

                <h2 className="mt-5 font-semibold text-heading">
                  Opening conversation
                </h2>

                <p className="mt-2 text-sm text-muted">
                  Loading your messages...
                </p>
              </div>
            ) : error ? (
              <div
                role="alert"
                className="flex min-h-[620px] flex-col items-center justify-center px-6 text-center"
              >
                <h2 className="font-semibold text-heading">
                  Unable to load conversations
                </h2>

                <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
                  {error}
                </p>

                <button
                  type="button"
                  onClick={refresh}
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90"
                >
                  <RefreshCw size={15} />
                  Try again
                </button>
              </div>
            ) : conversationMissing ? (
              <div className="flex min-h-[620px] flex-col items-center justify-center px-6 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-surface text-muted">
                  <MessageSquare size={23} />
                </div>

                <h2 className="mt-5 text-lg font-bold text-heading">
                  Conversation unavailable
                </h2>

                <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
                  This conversation may no longer exist, or your account may not
                  have permission to access it.
                </p>

                <Link
                  to="/messages"
                  className="mt-6 inline-flex min-h-10 items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-heading transition-colors hover:border-brand-500/30 hover:bg-surface-soft"
                >
                  Back to inbox
                  <ArrowRight size={15} />
                </Link>
              </div>
            ) : activeConversation ? (
              <ChatRoom
                key={activeConversation._id}
                conversation={activeConversation}
                currentUserId={user?._id}
              />
            ) : null}
          </div>
        </div>
      </section>
    </div>
  );
}
