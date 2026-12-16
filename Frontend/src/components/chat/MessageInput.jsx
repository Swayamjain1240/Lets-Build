import { LoaderCircle, Send } from "lucide-react";

import { useRef, useState } from "react";

export default function MessageInput({
  onSend,
  sending = false,
  disabled = false,
}) {
  const [content, setContent] = useState("");
  const textareaRef = useRef(null);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const cleanContent = content.trim();

    if (!cleanContent || sending || disabled) {
      return;
    }

    const success = await onSend?.(cleanContent);

    if (success) {
      setContent("");

      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }
    }
  };

  const handleChange = (event) => {
    const nextValue = event.target.value;

    setContent(nextValue);

    // Grow the textarea with its content, up to a comfortable limit.
    event.target.style.height = "auto";
    event.target.style.height = `${Math.min(event.target.scrollHeight, 136)}px`;
  };

  const handleKeyDown = (event) => {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  };

  const cannotSend = disabled || sending || !content.trim();

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Send a message"
      className="shrink-0 border-t border-border bg-surface px-3 py-3 sm:px-5 sm:py-4"
    >
      <div className="mx-auto max-w-4xl">
        <div className="flex items-end gap-2 rounded-2xl border border-border bg-background p-2 transition-colors focus-within:border-brand-500/40 focus-within:ring-2 focus-within:ring-brand-500/10 sm:gap-3 sm:p-2.5">
          <textarea
            ref={textareaRef}
            value={content}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            disabled={disabled || sending}
            rows={1}
            aria-label="Message"
            aria-describedby="message-composer-hint"
            placeholder={
              disabled
                ? "Messages are unavailable right now..."
                : "Write a message..."
            }
            className="max-h-32 min-h-10 min-w-0 flex-1 resize-none overflow-y-auto bg-transparent px-2 py-2 text-sm leading-6 text-heading outline-none placeholder:text-muted disabled:cursor-not-allowed disabled:opacity-50"
          />

          <button
            type="submit"
            disabled={cannotSend}
            aria-label={sending ? "Sending message" : "Send message"}
            title="Send message"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-500 text-white shadow-sm shadow-brand-500/10 transition-all hover:-translate-y-0.5 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
          >
            {sending ? (
              <LoaderCircle size={18} className="animate-spin" />
            ) : (
              <Send size={17} />
            )}
          </button>
        </div>

        <div
          id="message-composer-hint"
          className="mt-2 flex flex-wrap items-center justify-between gap-2 px-1"
        >
          <p className="text-[10px] text-muted">
            Enter to send · Shift + Enter for a new line
          </p>

          {sending && (
            <span
              role="status"
              className="text-[10px] font-medium text-brand-400"
            >
              Sending message...
            </span>
          )}
        </div>
      </div>
    </form>
  );
}
