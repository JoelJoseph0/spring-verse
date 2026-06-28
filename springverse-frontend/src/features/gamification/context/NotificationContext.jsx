import { createContext, useContext, useState, useCallback } from "react";

const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([]);

  const showNotification = useCallback((notification) => {
    const id = Date.now() + Math.random();
    const newNotification = { id, ...notification };
    
    setNotifications((prev) => [...prev, newNotification]);

    // Auto-remove after duration
    const duration = notification.duration || 5000;
    setTimeout(() => {
      removeNotification(id);
    }, duration);

    return id;
  }, []);

  const removeNotification = useCallback((id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const showXpGain = useCallback((xp, source = "Lesson Complete") => {
    showNotification({
      type: "xp",
      title: `+${xp} XP`,
      message: source,
      icon: "⚡",
      duration: 3000,
    });
  }, [showNotification]);

  const showLevelUp = useCallback((newLevel, levelTitle) => {
    showNotification({
      type: "levelup",
      title: `Level Up! 🎉`,
      message: `You reached Level ${newLevel}: ${levelTitle}`,
      icon: "🆙",
      duration: 6000,
    });
  }, [showNotification]);

  const showAchievement = useCallback((achievement) => {
    showNotification({
      type: "achievement",
      title: "Achievement Unlocked!",
      message: `${achievement.icon} ${achievement.title}`,
      subMessage: `+${achievement.xpReward} XP`,
      icon: "🏆",
      duration: 6000,
    });
  }, [showNotification]);

  const showStreakMilestone = useCallback((days) => {
    showNotification({
      type: "streak",
      title: `${days}-Day Streak! 🔥`,
      message: "You're on fire! Keep learning daily.",
      icon: "🔥",
      duration: 5000,
    });
  }, [showNotification]);

  const showQuestComplete = useCallback((questTitle, xp) => {
    showNotification({
      type: "quest",
      title: "Quest Complete!",
      message: `${questTitle} (+${xp} XP)`,
      icon: "⚔️",
      duration: 4000,
    });
  }, [showNotification]);

  const showError = useCallback((message) => {
    showNotification({
      type: "error",
      title: "Error",
      message,
      icon: "❌",
      duration: 4000,
    });
  }, [showNotification]);

  const showSuccess = useCallback((message) => {
    showNotification({
      type: "success",
      title: "Success",
      message,
      icon: "✅",
      duration: 3000,
    });
  }, [showNotification]);

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        showNotification,
        removeNotification,
        showXpGain,
        showLevelUp,
        showAchievement,
        showStreakMilestone,
        showQuestComplete,
        showError,
        showSuccess,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error("useNotifications must be used within NotificationProvider");
  }
  return context;
};
