const skeletonMessages = [
  { side: "left", width: "w-2/3" },
  { side: "right", width: "w-1/2" },
  { side: "left", width: "w-3/5" },
  { side: "right", width: "w-2/3" },
  { side: "left", width: "w-1/2" },
];

export default function ChatSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading messages"
      className="mx-auto w-full max-w-4xl space-y-6 px-4 py-6 sm:px-5"
    >
      {skeletonMessages.map((message, index) => (
        <div
          key={index}
          aria-hidden="true"
          className={`flex animate-pulse motion-reduce:animate-none ${
            message.side === "right" ? "justify-end" : "justify-start"
          }`}
        >
          <div
            className={`${message.width} max-w-md rounded-2xl border border-border bg-surface p-4`}
          >
            <div className="h-3 w-full rounded bg-surface-soft" />

            <div className="mt-2 h-3 w-4/5 rounded bg-surface-soft" />

            <div className="ml-auto mt-4 h-2.5 w-12 rounded bg-surface-soft" />
          </div>
        </div>
      ))}

      <span className="sr-only">Loading conversation messages...</span>
    </div>
  );
}
