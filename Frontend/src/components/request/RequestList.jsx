import { ArrowRight, Inbox, RefreshCw, Search, Send } from "lucide-react";

import { Link } from "react-router-dom";

import RequestCard from "./RequestCard.jsx";
import RequestActions from "./RequestActions.jsx";
import RequestSkeleton from "./RequestSkeleton.jsx";

export default function RequestList({
  requests = [],
  loading = false,
  error = "",
  mode = "received",
  processingRequestId = "",
  processingAction = "",
  onRetry,
  onAccept,
  onReject,
}) {
  const isSent = mode === "sent";

  if (loading) {
    return <RequestSkeleton cards={4} />;
  }

  if (error) {
    return (
      <section className="rounded-3xl border border-border bg-surface px-6 py-12 text-center sm:px-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/5 text-red-400">
          <RefreshCw size={23} />
        </div>

        <h2 className="mt-5 text-lg font-bold text-heading">
          Unable to load {isSent ? "sent" : "received"} requests
        </h2>

        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
          {error}
        </p>

        <button
          type="button"
          onClick={onRetry}
          className="mx-auto mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          <RefreshCw size={16} />
          Try again
        </button>
      </section>
    );
  }

  if (requests.length === 0) {
    const Icon = isSent ? Send : Inbox;

    return (
      <section className="relative isolate overflow-hidden rounded-3xl border border-dashed border-border bg-surface/60 px-6 py-14 text-center sm:px-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 -z-10 h-48 w-48 -translate-x-1/2 rounded-full bg-brand-500/[0.06] blur-3xl"
        />

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-brand-500/15 bg-brand-500/[0.06] text-brand-400">
          <Icon size={27} />
        </div>

        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-brand-400">
          {isSent ? "Outgoing activity" : "Incoming activity"}
        </p>

        <h2 className="mt-2 text-xl font-bold text-heading">
          {isSent ? "No sent requests yet" : "Your inbox is clear"}
        </h2>

        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted">
          {isSent
            ? "When you send a join request or receive an invitation, it will appear here so you can track its progress."
            : "New project join requests and invitations from developers will appear here. You can review and respond to them from this page."}
        </p>

        <Link
          to={isSent ? "/recruitments" : "/developers"}
          className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-background px-5 py-2.5 text-sm font-semibold text-heading transition-colors hover:border-brand-500/30 hover:bg-surface"
        >
          {isSent ? "Explore opportunities" : "Discover developers"}
          <ArrowRight size={16} />
        </Link>
      </section>
    );
  }

  return (
    <section
      id="requests-panel"
      role="tabpanel"
      aria-labelledby={`requests-tab-${mode}`}
      className="space-y-4"
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-medium text-muted">
          Showing {requests.length} {requests.length === 1 ? "item" : "items"}
        </p>

        <span className="inline-flex items-center gap-1.5 text-xs text-muted">
          <Search size={13} />
          Sorted by latest
        </span>
      </div>

      <div className="grid items-stretch gap-4 lg:grid-cols-2">
        {requests.map((request) => {
          const isProcessing = request._id === processingRequestId;

          return (
            <RequestCard key={request._id} request={request} mode={mode}>
              {!isSent && (
                <RequestActions
                  request={request}
                  action={isProcessing ? processingAction : ""}
                  processingRequestId={processingRequestId}
                  onAccept={onAccept}
                  onReject={onReject}
                />
              )}
            </RequestCard>
          );
        })}
      </div>
    </section>
  );
}
