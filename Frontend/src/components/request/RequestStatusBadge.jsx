const STATUS_STYLES = {
  PENDING: "border-amber-500/20 bg-amber-500/10 text-amber-400",

  ACCEPTED: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",

  REJECTED: "border-red-500/20 bg-red-500/10 text-red-400",
};

const STATUS_LABELS = {
  PENDING: "Pending",
  ACCEPTED: "Accepted",
  REJECTED: "Rejected",
};

const STATUS_DOTS = {
  PENDING: "bg-amber-400",
  ACCEPTED: "bg-emerald-400",
  REJECTED: "bg-red-400",
};

export default function RequestStatusBadge({ status }) {
  const normalized = String(status || "").toUpperCase();

  const styles =
    STATUS_STYLES[normalized] || "border-border bg-surface-soft text-muted";

  const label = STATUS_LABELS[normalized] || "Unknown";

  const dot = STATUS_DOTS[normalized] || "bg-muted";

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold ${styles}`}
    >
      <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${dot}`} />

      {label}
    </span>
  );
}
