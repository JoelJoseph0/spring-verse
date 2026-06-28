import { useEffect } from "react";

export default function LevelUpModal({ data, onClose }) {
  if (!data) return null;

  const { oldLevel, newLevel, title } = data;

  const getZone = (level) => {
    if (level >= 6) return "🧠 Agent Arena";
    if (level >= 5) return "🤖 AI Lab";
    if (level >= 4) return "🗄️ Data Dungeon";
    if (level >= 3) return "🚀 Boot Mountain";
    if (level >= 2) return "🌱 Spring Forest";
    return "☕ Java Valley";
  };

  // Auto close after 4 sec
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="levelup-backdrop">
      
      <div className="levelup-modal">
        
        {/* Icon */}
        <div className="levelup-icon">
          🎉
        </div>

        {/* Title */}
        <h1>Level Up!</h1>

        {/* Description */}
        <p>
          You advanced from <strong>Level {oldLevel}</strong> to{" "}
          <strong>Level {newLevel}</strong>
        </p>

        {/* Rank Title */}
        <h2>{title}</h2>

        {/* Zone */}
        <div className="levelup-zone">
          {getZone(newLevel)}
        </div>

        {/* CTA */}
        <button
          className="levelup-btn"
          onClick={onClose}
        >
          Continue 🚀
        </button>

      </div>
    </div>
  );
}