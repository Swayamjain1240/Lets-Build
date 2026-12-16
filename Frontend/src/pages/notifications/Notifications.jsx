import {
  Bell,
  CheckCheck,
  CircleDot,
  Clock3,
  Inbox,
  RefreshCw,
  Sparkles,
} from "lucide-react";

import { useMemo, useState } from "react";

import NotificationItem from "../../components/notification/NotificationItem.jsx";
import NotificationSkeleton from "../../components/notification/NotificationSkeleton.jsx";

import useNotifications from "../../hooks/useNotifications.js";

const FILTERS = [
  { value: "all", label: "All" },
  { value: "unread", label: "Unread" },
  { value: "read", label: "Read" },
];

const sortNotifications = (notifications) => {
  return [...notifications].sort(
    (a, b) =>
      (new Date(b.createdAt).getTime() || 0) -
      (new Date(a.createdAt).getTime() || 0),
  );
};

const getDateGroup = (value) => {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Earlier";
  }

  const now = new Date();

  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  if (date >= today) {
    return "Today";
  }

  if (date >= yesterday) {
    return "Yesterday";
  }

  return "Earlier";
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

export default function Notifications() {
  const {
    notifications,
    unreadCount,
    loading,
    error,
    refresh,
    markAsRead,
    markAllAsRead,
  } = useNotifications();

  const [filter, setFilter] = useState("all");
  const [actionError, setActionError] = useState("");
  const [markingAll, setMarkingAll] = useState(false);

  const sortedNotifications = useMemo(
    () => sortNotifications(notifications),
    [notifications],
  );

  const readCount = Math.max(notifications.length - unreadCount, 0);

  const filteredNotifications = useMemo(() => {
    if (filter === "unread") {
      return sortedNotifications.filter((notification) => !notification.isRead);
    }

    if (filter === "read") {
      return sortedNotifications.filter((notification) => notification.isRead);
    }

    return sortedNotifications;
  }, [filter, sortedNotifications]);

  const groupedNotifications = useMemo(() => {
    const groups = {
      Today: [],
      Yesterday: [],
      Earlier: [],
    };

    filteredNotifications.forEach((notification) => {
      const group = getDateGroup(notification.createdAt);
      groups[group].push(notification);
    });

    return Object.entries(groups).filter(([, items]) => items.length > 0);
  }, [filteredNotifications]);

  const handleMarkRead = async (notificationId) => {
    setActionError("");

    try {
      await markAsRead(notificationId);
    } catch (err) {
      setActionError(
        err.response?.data?.message ||
          "Unable to update notification. Please try again.",
      );
    }
  };

  const handleMarkAll = async () => {
    if (markingAll || unreadCount === 0) {
      return;
    }

    setMarkingAll(true);
    setActionError("");

    try {
      await markAllAsRead();
    } catch (err) {
      setActionError(
        err.response?.data?.message || "Unable to mark notifications as read.",
      );
    } finally {
      setMarkingAll(false);
    }
  };

  const handleRefresh = async () => {
    setActionError("");
    await refresh();
  };

  const filterCounts = {
    all: notifications.length,
    unread: unreadCount,
    read: readCount,
  };

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6">
      {/* Header */}
      <header className="relative isolate overflow-hidden rounded-3xl border border-border bg-surface p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 -z-10 h-64 w-64 rounded-full bg-brand-500/10 blur-3xl"
        />

        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/20 bg-brand-500/5 px-3 py-1 text-xs font-semibold text-brand-400">
              <Sparkles size={14} />
              Your activity
            </span>

            <h1 className="mt-4 text-2xl font-bold tracking-tight text-heading sm:text-3xl">
              Notifications
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
              Stay informed about project activity, collaboration requests,
              invitations, and messages from other developers.
            </p>

            <p className="mt-3 text-sm font-medium text-heading">
              {unreadCount > 0
                ? `${unreadCount} unread ${
                    unreadCount === 1 ? "notification" : "notifications"
                  }`
                : "You're all caught up."}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-2">
            <button
              type="button"
              onClick={handleRefresh}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-background/60 px-4 py-2.5 text-sm font-semibold text-heading transition-colors hover:border-brand-500/30 hover:bg-background disabled:cursor-not-allowed disabled:opacity-50"
            >
              <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
              Refresh
            </button>

            <button
              type="button"
              onClick={handleMarkAll}
              disabled={markingAll || unreadCount === 0}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <CheckCheck size={16} />

              {markingAll ? "Updating..." : "Mark all read"}
            </button>
          </div>
        </div>
      </header>

      {/* Summary */}
      <section className="grid gap-3 sm:grid-cols-3">
        <SummaryCard
          label="All notifications"
          value={notifications.length}
          description="Your complete activity feed"
          Icon={Inbox}
        />

        <SummaryCard
          label="Unread"
          value={unreadCount}
          description="Notifications you haven't opened"
          Icon={CircleDot}
        />

        <SummaryCard
          label="Read"
          value={readCount}
          description="Notifications already reviewed"
          Icon={CheckCheck}
        />
      </section>

      {actionError && (
        <div
          role="alert"
          className="rounded-2xl border border-red-500/20 bg-red-500/5 px-4 py-3.5 text-sm leading-6 text-red-400"
        >
          {actionError}
        </div>
      )}

      {/* Feed */}
      <section className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-heading">
              Activity feed
            </h2>

            <p className="mt-1 text-sm text-muted">
              Updates from your collaboration workspace.
            </p>
          </div>

          {!loading && !error && (
            <p className="text-xs font-medium text-muted">
              {filteredNotifications.length}{" "}
              {filteredNotifications.length === 1
                ? "notification"
                : "notifications"}
            </p>
          )}
        </div>

        {/* Filters */}
        <div
          role="group"
          aria-label="Filter notifications"
          className="flex flex-wrap items-center gap-2 rounded-2xl border border-border bg-surface p-2"
        >
          {FILTERS.map((item) => {
            const active = filter === item.value;

            return (
              <button
                key={item.value}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(item.value)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-brand-500/10 text-brand-400"
                    : "text-muted hover:bg-background hover:text-heading"
                }`}
              >
                {item.label}

                <span
                  className={`rounded-md px-1.5 py-0.5 text-[10px] tabular-nums ${
                    active
                      ? "bg-brand-500/10 text-brand-400"
                      : "bg-surface-soft text-muted"
                  }`}
                >
                  {filterCounts[item.value]}
                </span>
              </button>
            );
          })}
        </div>

        {loading ? (
          <NotificationSkeleton items={6} />
        ) : error ? (
          <section className="rounded-3xl border border-border bg-surface px-6 py-12 text-center sm:px-10">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/5 text-red-400">
              <Bell size={24} />
            </div>

            <h2 className="mt-5 text-lg font-bold text-heading">
              Unable to load notifications
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
              {error}
            </p>

            <button
              type="button"
              onClick={handleRefresh}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              <RefreshCw size={16} />
              Try again
            </button>
          </section>
        ) : filteredNotifications.length === 0 ? (
          <section className="relative isolate overflow-hidden rounded-3xl border border-dashed border-border bg-surface/60 px-6 py-14 text-center sm:px-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 -z-10 h-48 w-48 -translate-x-1/2 rounded-full bg-brand-500/[0.06] blur-3xl"
            />

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-brand-500/15 bg-brand-500/[0.06] text-brand-400">
              {filter === "unread" ? (
                <CheckCheck size={27} />
              ) : (
                <Bell size={27} />
              )}
            </div>

            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-brand-400">
              {filter === "unread" ? "All caught up" : "Activity feed"}
            </p>

            <h2 className="mt-2 text-xl font-bold text-heading">
              {filter === "unread"
                ? "No unread notifications"
                : filter === "read"
                  ? "No read notifications"
                  : "No notifications yet"}
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted">
              {filter === "unread"
                ? "You've reviewed all your notifications. New activity will appear here."
                : filter === "read"
                  ? "Notifications you have opened will appear here."
                  : "Project updates, invitations, join requests, and messages will appear here as they happen."}
            </p>

            {filter !== "all" && notifications.length > 0 && (
              <button
                type="button"
                onClick={() => setFilter("all")}
                className="mt-6 rounded-xl border border-border bg-background px-5 py-2.5 text-sm font-semibold text-heading transition-colors hover:border-brand-500/30"
              >
                View all notifications
              </button>
            )}
          </section>
        ) : (
          <div id="notification-list" className="space-y-7" aria-live="polite">
            {groupedNotifications.map(([group, items]) => (
              <section
                key={group}
                aria-label={`${group} notifications`}
                className="space-y-3"
              >
                <div className="flex items-center gap-3">
                  <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-muted">
                    {group}
                  </h3>

                  <span className="text-xs tabular-nums text-muted">
                    {items.length}
                  </span>

                  <div className="h-px flex-1 bg-border-soft" />
                </div>

                <div className="space-y-3">
                  {items.map((notification) => (
                    <NotificationItem
                      key={notification._id}
                      notification={notification}
                      onRead={handleMarkRead}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </section>

      {!loading && !error && notifications.length > 0 && (
        <div className="flex items-center justify-center gap-2 border-t border-border-soft pt-5 text-xs text-muted">
          <Clock3 size={14} />
          Notifications are ordered from newest to oldest.
        </div>
      )}
    </div>
  );
}
