import { useCallback, useRef, useState } from "react";

import ChatHeader from "./ChatHeader.jsx";
import MessageList from "./MessageList.jsx";
import MessageInput from "./MessageInput.jsx";

import useMessages from "../../hooks/useMessages.js";
import useChatSocket from "../../hooks/useChatSocket.js";
import useChatScroll from "../../hooks/useChatScroll.js";

import { sendMessage } from "../../services/communicationService.js";

const extractMessage = (response) => {
  return response?.data?.message || response?.data || null;
};

export default function ChatRoom({ conversation, currentUserId }) {
  const conversationId = conversation?._id;

  const scrollContainerRef = useRef(null);

  const { messages, loading, error, refresh, appendMessage } =
    useMessages(conversationId);

  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");

  const handleSocketMessage = useCallback(
    (message) => {
      appendMessage(message);
    },
    [appendMessage],
  );

  const { connected } = useChatSocket({
    conversationId,
    onMessage: handleSocketMessage,
  });

  useChatScroll({
    containerRef: scrollContainerRef,
    messages,
    currentUserId,
  });

  const handleSend = async (content) => {
    if (sending || !conversationId) {
      return false;
    }

    const cleanContent = content.trim();

    if (!cleanContent) {
      return false;
    }

    setSending(true);
    setSendError("");

    try {
      const response = await sendMessage(conversationId, cleanContent);

      const message = extractMessage(response);

      if (!message?._id) {
        throw new Error("Message could not be sent.");
      }

      // appendMessage deduplicates messages that may also
      // arrive through the Socket.IO event.
      appendMessage(message);

      return true;
    } catch (err) {
      console.error("Failed to send message:", err);

      setSendError(
        err.response?.data?.message ||
          err.message ||
          "Unable to send your message. Please try again.",
      );

      return false;
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="flex h-[650px] min-h-[560px] flex-col bg-background">
      <ChatHeader
        conversation={conversation}
        currentUserId={currentUserId}
        connected={connected}
      />

      {/* Message timeline */}
      <div
        ref={scrollContainerRef}
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-background"
      >
        <MessageList
          messages={messages}
          loading={loading}
          error={error}
          currentUserId={currentUserId}
          onRetry={refresh}
        />
      </div>

      {/* Message sending error */}
      {sendError && (
        <div
          role="alert"
          className="flex items-start justify-between gap-3 border-t border-red-500/20 bg-red-500/5 px-4 py-3 sm:px-5"
        >
          <p className="text-xs leading-5 text-red-400">{sendError}</p>

          <button
            type="button"
            onClick={() => setSendError("")}
            aria-label="Dismiss message error"
            className="shrink-0 rounded-md px-2 py-1 text-xs font-semibold text-red-400 hover:bg-red-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/40"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Composer */}
      <MessageInput
        onSend={handleSend}
        sending={sending}
        disabled={loading || Boolean(error)}
      />
    </div>
  );
}
