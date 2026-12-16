import {
  Clock3,
  Inbox,
  RefreshCw,
  Send,
  ShieldCheck,
} from "lucide-react";

import { useMemo, useState } from "react";

import RequestTabs from "../../components/request/RequestTabs.jsx";
import RequestList from "../../components/request/RequestList.jsx";

import useRequests from "../../hooks/useRequests.js";

import { acceptRequest, rejectRequest } from "../../services/requestService.js";

const sortRequests = (requests) => {
  return [...requests].sort(
    (a, b) =>
      (new Date(b.createdAt).getTime() || 0) -
      (new Date(a.createdAt).getTime() || 0),
  );
};

const countPending = (requests) => {
  return requests.filter(
    (request) => String(request.status || "").toUpperCase() === "PENDING",
  ).length;
};

function SummaryCard({ label, value, description, Icon }) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium text-muted">{label}</p>

          <p className="mt-2 text-2xl font-bold tabular-nums text-heading">
            {value}
          </p>

          <p className="mt-1 text-xs leading-5 text-muted">{description}</p>
        </div>

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-500/20 bg-brand-500/10 text-brand-400">
          <Icon size={19} />
        </div>
      </div>
    </div>
  );
}

export default function Requests() {
  const [activeTab, setActiveTab] = useState("received");

  const received = useRequests("received");
  const sent = useRequests("sent");

  const [processingRequestId, setProcessingRequestId] = useState("");

  const [processingAction, setProcessingAction] = useState("");

  const [actionError, setActionError] = useState("");

  const receivedRequests = useMemo(
    () => sortRequests(received.requests),
    [received.requests],
  );

  const sentRequests = useMemo(
    () => sortRequests(sent.requests),
    [sent.requests],
  );

  const receivedPending = useMemo(
    () => countPending(receivedRequests),
    [receivedRequests],
  );

  const sentPending = useMemo(() => countPending(sentRequests), [sentRequests]);

  const current = activeTab === "received" ? received : sent;

  const currentRequests =
    activeTab === "received" ? receivedRequests : sentRequests;

  const isRefreshing = received.loading || sent.loading;

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setActionError("");
  };

  const handleRequestAction = async (request, action) => {
    if (
      processingRequestId ||
      String(request.status || "").toUpperCase() !== "PENDING"
    ) {
      return;
    }

    const isAccept = action === "accept";

    const isInvitation =
      String(request.type || "").toUpperCase() === "INVITATION";

    const subject = isInvitation ? "project invitation" : "join request";

    const confirmationMessage = isAccept
      ? `Accept this ${subject}?`
      : `Reject this ${subject}?`;

    const confirmed = window.confirm(confirmationMessage);

    if (!confirmed) return;

    setProcessingRequestId(request._id);
    setProcessingAction(action);
    setActionError("");

    try {
      if (isAccept) {
        await acceptRequest(request._id);
      } else {
        await rejectRequest(request._id);
      }

      await Promise.all([received.refresh(), sent.refresh()]);
    } catch (error) {
      setActionError(
        error.response?.data?.message ||
          `Unable to ${action} request. Please try again.`,
      );
    } finally {
      setProcessingRequestId("");
      setProcessingAction("");
    }
  };

  const handleRefresh = async () => {
    setActionError("");

    await Promise.all([received.refresh(), sent.refresh()]);
  };

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      {/* Page header */}
      <header className="relative isolate overflow-hidden rounded-3xl border border-border bg-surface p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 -z-10 h-64 w-64 rounded-full bg-brand-500/10 blur-3xl"
        />

        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/20 bg-brand-500/5 px-3 py-1 text-xs font-semibold text-brand-400">
              <ShieldCheck size={14} />
              Collaboration workspace
            </span>

            <h1 className="mt-4 text-2xl font-bold tracking-tight text-heading sm:text-3xl">
              Requests & invitations
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
              Keep track of collaboration requests, review developers who want
              to join your projects, and manage invitations you've sent.
            </p>
          </div>

          <button
            type="button"
            onClick={handleRefresh}
            disabled={isRefreshing || Boolean(processingRequestId)}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-border bg-background/60 px-4 py-2.5 text-sm font-semibold text-heading transition-colors hover:border-brand-500/30 hover:bg-background disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={isRefreshing ? "animate-spin" : ""}
            />

            {isRefreshing ? "Refreshing..." : "Refresh"}
          </button>
        </div>
      </header>

      {/* Summary */}
      <section className="grid gap-3 sm:grid-cols-3">
        <SummaryCard
          label="Received requests"
          value={receivedRequests.length}
          description="Requests and invitations sent to you"
          Icon={Inbox}
        />

        <SummaryCard
          label="Awaiting your response"
          value={receivedPending}
          description="Received items that need a decision"
          Icon={Clock3}
        />

        <SummaryCard
          label="Sent requests"
          value={sentRequests.length}
          description={`${sentPending} awaiting a response`}
          Icon={Send}
        />
      </section>

      {/* Request navigation */}
      <section className="space-y-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-heading">
              Your activity
            </h2>

            <p className="mt-1 text-sm text-muted">
              Review the latest collaboration activity.
            </p>
          </div>

          {!current.loading && !current.error && (
            <p className="text-xs font-medium text-muted">
              {currentRequests.length}{" "}
              {currentRequests.length === 1 ? "request" : "requests"}
            </p>
          )}
        </div>

        <RequestTabs
          activeTab={activeTab}
          onChange={handleTabChange}
          receivedCount={receivedRequests.length}
          sentCount={sentRequests.length}
          receivedPendingCount={receivedPending}
          sentPendingCount={sentPending}
        />

        {actionError && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-2xl border border-red-500/20 bg-red-500/5 px-4 py-3.5 text-sm text-red-400"
          >
            <ShieldCheck size={18} className="mt-0.5 shrink-0" />

            <p className="leading-6">{actionError}</p>
          </div>
        )}

        <RequestList
          requests={currentRequests}
          loading={current.loading}
          error={current.error}
          mode={activeTab}
          onRetry={current.refresh}
          processingRequestId={processingRequestId}
          processingAction={processingAction}
          onAccept={(request) => handleRequestAction(request, "accept")}
          onReject={(request) => handleRequestAction(request, "reject")}
        />
      </section>
    </div>
  );
}
