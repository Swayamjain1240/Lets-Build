import { Bell } from "lucide-react";

import { useNavigate } from "react-router-dom";

import useNotifications from "../../hooks/useNotifications.js";

export default function NotificationBell() {
  const navigate = useNavigate();

  const { unreadCount = 0 } = useNotifications();

  const label =
    unreadCount > 0 ? `Notifications, ${unreadCount} unread` : "Notifications";

  return (
    <button
      type="button"
      onClick={() => navigate("/notifications")}
      aria-label={label}
      title={label}
      className="
        group relative
        flex h-10 w-10
        items-center justify-center
        rounded-xl
        border border-transparent
        text-muted
        transition-all duration-200
        hover:border-border
        hover:bg-surface
        hover:text-heading
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-brand-500/40
      "
    >
      <Bell
        size={20}
        className="transition-transform duration-200 group-hover:-rotate-6"
      />

      {unreadCount > 0 && (
        <span
          aria-hidden="true"
          className="
            absolute
            -right-1
            -top-1
            flex
            h-5
            min-w-5
            items-center
            justify-center
            rounded-full
            border-2
            border-background
            bg-red-500
            px-1
            text-[9px]
            font-bold
            leading-none
            text-white
            shadow-sm
          "
        >
          {unreadCount > 99 ? "99+" : unreadCount}
        </span>
      )}
    </button>
  );
}
