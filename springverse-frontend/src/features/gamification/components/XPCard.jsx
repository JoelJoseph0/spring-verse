export default function XPCard({ user }) {
  if (!user) return null;

  return (
    <div className="xp-card">

      <h2>🏆 Your Progress</h2>

      <div className="xp-level">
        Level {user.currentLevel}
      </div>

      <div className="xp-title">
        {user.currentLevelTitle}
      </div>

      <div className="xp-points">
        {user.totalXp} XP
      </div>

      <div className="xp-progress">
        <div
          className="xp-fill"
          style={{ width: `${user.progressPercent}%` }}
        />
      </div>

      <div className="xp-next">
        {user.xpToNextLevel > 0
          ? `${user.xpToNextLevel} XP to next level`
          : "Mastered 🎉"}
      </div>

    </div>
  );
}