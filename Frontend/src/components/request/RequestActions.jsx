import { Check, X } from "lucide-react";

export default function RequestActions({
  request,
  action = "",
  processingRequestId = "",
  onAccept,
  onReject,
}) {
  const status = String(request?.status || "").toUpperCase();

  if (status !== "PENDING") {
    return null;
  }

  const accepting = action === "accept";
  const rejecting = action === "reject";

  const processing = accepting || rejecting;

  const anotherRequestProcessing = Boolean(processingRequestId) && !processing;

  const disabled = processing || anotherRequestProcessing;

  return (
    <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
      <button
        type="button"
        onClick={() => onReject?.(request)}
        disabled={disabled}
        className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-500/20 bg-red-500/[0.04] px-4 py-2.5 text-xs font-semibold text-red-400 transition-colors hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <X size={15} />

        {rejecting ? "Rejecting..." : "Reject"}
      </button>

      <button
        type="button"
        onClick={() => onAccept?.(request)}
        disabled={disabled}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-4 py-2.5 text-xs font-semibold text-white transition-all hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Check size={15} />

        {accepting ? "Accepting..." : "Accept"}
      </button>
    </div>
  );
}
