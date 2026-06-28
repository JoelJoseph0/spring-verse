export default function PlayerCard({ user }) {
  if (!user) return null;

  const displayName = user.displayName || user.username || "Learner";
  const avatarLetter = displayName.charAt(0).toUpperCase();

  const level = user.currentLevel || 1;
  const title = user.currentLevelTitle || "Java Apprentice";
  const totalXp = user.totalXp || 0;
  const progressPercent = user.progressPercent || 0;
  const xpToNextLevel = user.xpToNextLevel || 0;

  const getRankIcon = (level) => {
    if (level >= 6) return "🧠";
    if (level >= 5) return "🤖";
    if (level >= 4) return "🗄️";
    if (level >= 3) return "🚀";
    if (level >= 2) return "🌱";
    return "☕";
  };

  const getRankLabel = (level) => {
    if (level >= 6) return "Agent Arena";
    if (level >= 5) return "AI Lab";
    if (level >= 4) return "Data Dungeon";
    if (level >= 3) return "Boot Mountain";
    if (level >= 2) return "Spring Forest";
    return "Java Valley";
  };

  return (
    <section className="player-card">
      <div className="player-card-bg" />

      <div className="player-card-content">
        <div className="player-profile">
          <div className="player-avatar">
            <span>{avatarLetter}</span>
            <div className="player-avatar-ring" />
          </div>

          <div className="player-info">
            <span className="player-kicker">Current Hero</span>

            <h2>{displayName}</h2>

            <p>
              Level {level} · {title}
            </p>
          </div>
        </div>

        <div className="player-rank">
          <div className="rank-icon">
            {getRankIcon(level)}
          </div>

          <div>
            <span>Current Zone</span>
            <strong>{getRankLabel(level)}</strong>
          </div>
        </div>

        <div className="player-xp-panel">
          <div className="player-xp-header">
            <div>
              <span>Total XP</span>
              <strong>{totalXp.toLocaleString()} XP</strong>
            </div>

            <div className="level-pill">
              Lv {level}
            </div>
          </div>

          <div className="player-xp-bar">
            <div
              className="player-xp-fill"
              style={{ width: `${Math.min(progressPercent, 100)}%` }}
            />
          </div>

          <div className="player-xp-footer">
            <span>{progressPercent}% completed</span>

            <span>
              {xpToNextLevel > 0
                ? `${xpToNextLevel} XP to next level`
                : "Max level reached 🎉"}
            </span>
          </div>
        </div>

        <div className="player-stats">
          <div className="player-stat">
            <span>🔥</span>
            <div>
              <strong>{user.streakDays || 0}</strong>
              <small>Day streak</small>
            </div>
          </div>

          <div className="player-stat">
            <span>🏆</span>
            <div>
              <strong>{level}</strong>
              <small>Current level</small>
            </div>
          </div>

          <div className="player-stat">
            <span>⚡</span>
            <div>
              <strong>{totalXp}</strong>
              <small>Total XP</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}