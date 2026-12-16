import { Inbox, Send } from "lucide-react";

const tabs = [
  {
    value: "received",
    label: "Received",
    description: "Requests sent to you",
    Icon: Inbox,
  },
  {
    value: "sent",
    label: "Sent",
    description: "Requests sent by you",
    Icon: Send,
  },
];

export default function RequestTabs({
  activeTab,
  onChange,
  receivedCount = 0,
  sentCount = 0,
  receivedPendingCount = 0,
  sentPendingCount = 0,
}) {
  return (
    <div
      role="tablist"
      aria-label="Request categories"
      className="grid grid-cols-2 gap-2 rounded-2xl border border-border bg-surface p-2"
    >
      {tabs.map((tab) => {
        const active = activeTab === tab.value;

        const count = tab.value === "received" ? receivedCount : sentCount;

        const pendingCount =
          tab.value === "received" ? receivedPendingCount : sentPendingCount;

        const Icon = tab.Icon;

        return (
          <button
            key={tab.value}
            id={`requests-tab-${tab.value}`}
            type="button"
            role="tab"
            aria-selected={active}
            aria-controls="requests-panel"
            onClick={() => onChange(tab.value)}
            className={`group flex min-w-0 items-center gap-3 rounded-xl px-3 py-3 text-left transition-all sm:px-4 ${
              active
                ? "border border-brand-500/20 bg-brand-500/[0.06] shadow-sm"
                : "border border-transparent hover:bg-background"
            }`}
          >
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                active
                  ? "bg-brand-500/10 text-brand-400"
                  : "bg-surface-soft text-muted group-hover:text-heading"
              }`}
            >
              <Icon size={19} />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`text-sm font-semibold ${
                    active ? "text-heading" : "text-muted"
                  }`}
                >
                  {tab.label}
                </span>

                <span
                  className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold tabular-nums ${
                    active
                      ? "bg-brand-500/10 text-brand-400"
                      : "bg-surface-soft text-muted"
                  }`}
                >
                  {count}
                </span>
              </div>

              <p className="mt-1 hidden text-xs text-muted sm:block">
                {tab.description}
              </p>
            </div>

            {pendingCount > 0 && (
              <span className="hidden shrink-0 rounded-full border border-amber-500/20 bg-amber-500/5 px-2 py-1 text-[10px] font-semibold text-amber-400 sm:inline-flex">
                {pendingCount} pending
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
