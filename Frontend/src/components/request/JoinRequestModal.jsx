import { ArrowRight, MessageSquareText, Send, X } from "lucide-react";

import { useState } from "react";

import useCreateRequest from "../../hooks/useCreateRequest.js";

import {
  buildJoinRequestPayload,
  validateRequestTarget,
} from "../../utils/requestPayload.js";

const getId = (value) =>
  String(typeof value === "object" ? value?._id || "" : value || "");

export default function JoinRequestModal({ recruitment, onClose, onSuccess }) {
  const [message, setMessage] = useState("");

  const { submitting, error, submitRequest } = useCreateRequest();

  const project =
    typeof recruitment?.project === "object" ? recruitment.project : null;

  const projectId = getId(project?._id);
  const ownerId = getId(project?.owner);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationError = validateRequestTarget({
      projectId,
      receiverId: ownerId,
    });

    if (validationError) return;

    const payload = buildJoinRequestPayload({
      projectId,
      receiverId: ownerId,
      message,
    });

    const response = await submitRequest(payload);

    if (!response) return;

    onSuccess?.(response);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="join-request-title"
    >
      <div className="relative my-auto w-full max-w-xl overflow-hidden rounded-3xl border border-border bg-surface shadow-2xl shadow-black/30">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-brand-500/10 blur-3xl"
        />

        <div className="relative flex items-start justify-between gap-4 border-b border-border-soft px-6 py-5 sm:px-7">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-brand-500/20 bg-brand-500/10 text-brand-400">
              <MessageSquareText size={20} />
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-400">
                Collaboration request
              </p>

              <h2
                id="join-request-title"
                className="mt-1 text-xl font-bold text-heading"
              >
                Request to join
              </h2>

              {project?.title && (
                <p className="mt-1 text-sm text-muted">{project.title}</p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            aria-label="Close join request dialog"
            className="rounded-xl border border-border p-2 text-muted transition-colors hover:bg-background hover:text-heading disabled:cursor-not-allowed disabled:opacity-50"
          >
            <X size={18} />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="relative space-y-5 px-6 py-6 sm:px-7"
        >
          <div className="rounded-2xl border border-border-soft bg-background/60 p-4">
            <p className="text-sm font-semibold text-heading">
              Introduce yourself
            </p>

            <p className="mt-1 text-xs leading-5 text-muted">
              A short, relevant message can help the project owner understand
              your interest and potential contribution.
            </p>
          </div>

          <div>
            <label
              htmlFor="join-message"
              className="flex items-center justify-between gap-3 text-sm font-semibold text-heading"
            >
              Your message
              <span className="text-xs font-normal text-muted">Optional</span>
            </label>

            <textarea
              id="join-message"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              disabled={submitting}
              rows={5}
              placeholder="Hi! I'm interested in contributing to this project. I have experience with..."
              className="mt-2 w-full resize-y rounded-2xl border border-border bg-background px-4 py-3.5 text-sm leading-6 text-heading outline-none transition-colors placeholder:text-muted/70 focus:border-brand-500/50 focus:ring-2 focus:ring-brand-500/10 disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-red-500/20 bg-red-500/5 px-4 py-3 text-sm leading-6 text-red-400"
            >
              {error}
            </div>
          )}

          {(!projectId || !ownerId) && (
            <p className="rounded-xl border border-amber-500/20 bg-amber-500/5 px-4 py-3 text-sm leading-6 text-amber-400">
              The project owner information is unavailable, so this request
              cannot be submitted right now.
            </p>
          )}

          <div className="flex flex-col-reverse gap-3 border-t border-border-soft pt-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="rounded-xl border border-border px-5 py-2.5 text-sm font-semibold text-heading transition-colors hover:bg-background disabled:cursor-not-allowed disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={submitting || !projectId || !ownerId}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send size={16} />

              {submitting ? "Sending request..." : "Send join request"}

              {!submitting && <ArrowRight size={16} />}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
