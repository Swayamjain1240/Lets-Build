const getLabel = (score) => {
  if (score >= 90) {
    return "Excellent match";
  }

  if (score >= 75) {
    return "Strong match";
  }

  if (score >= 60) {
    return "Relevant match";
  }

  return "Possible match";
};

export default function MatchScore({ score = 0 }) {
  const numericScore = Number(score);

  const safeScore = Math.min(
    Math.max(Number.isFinite(numericScore) ? numericScore : 0, 0),
    100,
  );

  const roundedScore = Math.round(safeScore);
  const label = getLabel(safeScore);

  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - safeScore / 100);

  return (
    <div
      className="flex shrink-0 flex-col items-center gap-1"
      role="img"
      aria-label={`${roundedScore} percent match. ${label}.`}
      title={`${roundedScore}% — ${label}`}
    >
      <div className="relative h-12 w-12">
        <svg
          viewBox="0 0 44 44"
          className="h-full w-full -rotate-90"
          aria-hidden="true"
        >
          <circle
            cx="22"
            cy="22"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            className="text-surface-soft"
          />

          <circle
            cx="22"
            cy="22"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray={`${circumference} ${circumference}`}
            strokeDashoffset={offset}
            className="text-brand-400"
          />
        </svg>

        <span className="absolute inset-0 flex items-center justify-center text-[11px] font-bold tabular-nums text-heading">
          {roundedScore}
        </span>
      </div>

      <span className="max-w-20 text-center text-[9px] font-semibold leading-3 text-muted">
        {label}
      </span>
    </div>
  );
}
