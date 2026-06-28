import { useEffect, useState } from "react";

export default function NotificationToast({ notification, onRemove }) {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsExiting(true);
      setTimeout(() => onRemove(notification.id), 300);
    }, notification.duration || 5000);

    return () => clearTimeout(timer);
  }, [notification, onRemove]);

  const getTypeStyles = () => {
    switch (notification.type) {
      case "xp":
        return {
          background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
          borderColor: "#6366f1",
        };
      case "levelup":
        return {
          background: "linear-gradient(135deg, #f59e0b, #ea580c)",
          borderColor: "#f97316",
        };
      case "achievement":
        return {
          background: "linear-gradient(135deg, #10b981, #059669)",
          borderColor: "#0d9488",
        };
      case "streak":
        return {
          background: "linear-gradient(135deg, #ef4444, #dc2626)",
          borderColor: "#f87171",
        };
      case "quest":
        return {
          background: "linear-gradient(135deg, #8b5cf6, #7c3aed)",
          borderColor: "#a78bfa",
        };
      case "error":
        return {
          background: "#fee2e2",
          borderColor: "#ef4444",
          color: "#991b1b",
        };
      case "success":
        return {
          background: "#dcfce7",
          borderColor: "#22c55e",
          color: "#166534",
        };
      default:
        return {
          background: "#ffffff",
          borderColor: "#e2e8f0",
          color: "#0f172a",
        };
    }
  };

  const styles = getTypeStyles();
  const isDark = ["xp", "levelup", "achievement", "streak", "quest"].includes(
    notification.type
  );

  return (
    <div
      className={`notification-toast ${isExiting ? "exiting" : ""}`}
      style={{
        background: styles.background,
        borderLeft: `4px solid ${styles.borderColor}`,
        color: isDark ? "#ffffff" : styles.color,
      }}
    >
      <div className="notification-icon">
        {notification.icon || "🔔"}
      </div>

      <div className="notification-content">
        <h4>{notification.title}</h4>
        <p>{notification.message}</p>
        {notification.subMessage && (
          <small>{notification.subMessage}</small>
        )}
      </div>

      <button
        className="notification-close"
        onClick={() => {
          setIsExiting(true);
          setTimeout(() => onRemove(notification.id), 300);
        }}
        style={{ color: isDark ? "#ffffff" : styles.color }}
      >
        ✕
      </button>
    </div>
  );
}
