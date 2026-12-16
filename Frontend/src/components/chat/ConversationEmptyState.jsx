import { ArrowRight, MessageCircle, SearchX, Users } from "lucide-react";

import { Link } from "react-router-dom";

export default function ConversationEmptyState({
  type = "selection",
  onClear,
}) {
  if (type === "search") {
    return (
      <section className="flex min-h-72 flex-col items-center justify-center px-6 py-10 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-surface text-muted">
          <SearchX size={24} />
        </div>

        <h2 className="mt-5 text-base font-bold text-heading">
          No matching conversations
        </h2>

        <p className="mt-2 max-w-xs text-sm leading-6 text-muted">
          Try searching with another developer name, message, or project title.
        </p>

        {onClear && (
          <button
            type="button"
            onClick={onClear}
            className="mt-5 rounded-xl border border-border bg-surface px-4 py-2 text-xs font-semibold text-heading transition-colors hover:border-brand-500/30 hover:bg-surface-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
          >
            Clear search
          </button>
        )}
      </section>
    );
  }

  if (type === "list") {
    return (
      <section className="flex min-h-80 flex-col items-center justify-center px-6 py-10 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-brand-500/15 bg-brand-500/[0.06] text-brand-400">
          <Users size={24} />
        </div>

        <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.14em] text-brand-400">
          Your inbox
        </p>

        <h2 className="mt-2 text-base font-bold text-heading">
          No conversations yet
        </h2>

        <p className="mt-2 max-w-xs text-sm leading-6 text-muted">
          Connect with developers and start a conversation about your next
          collaboration.
        </p>

        <Link
          to="/developers"
          className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-xl bg-brand-500 px-4 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
        >
          Browse developers
          <ArrowRight size={14} />
        </Link>
      </section>
    );
  }

  return (
    <section className="relative isolate flex min-h-[620px] flex-col items-center justify-center overflow-hidden px-6 py-12 text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/[0.06] blur-3xl"
      />

      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-brand-500/15 bg-brand-500/[0.06] text-brand-400">
        <MessageCircle size={27} />
      </div>

      <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.14em] text-brand-400">
        Your communication space
      </p>

      <h2 className="mt-2 text-xl font-bold text-heading">
        Select a conversation
      </h2>

      <p className="mt-3 max-w-sm text-sm leading-7 text-muted">
        Choose a developer from your inbox to open the conversation. Your
        messages and collaboration discussions will appear here.
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/developers"
          className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-xs font-semibold text-heading transition-colors hover:border-brand-500/30 hover:bg-surface-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
        >
          <Users size={14} />
          Find developers
        </Link>
      </div>
    </section>
  );
}
