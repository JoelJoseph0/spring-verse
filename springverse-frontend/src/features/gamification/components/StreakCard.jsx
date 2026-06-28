export default function StreakCard({ user }) {
  if (!user) return null;

  const streakDays = user.streakDays || 0;

  const getStreakMessage = () => {
    if (streakDays >= 30) {
      return "Legendary consistency! You are unstoppable.";
    }

    if (streakDays >= 14) {
      return "Amazing discipline! Keep the streak alive.";
    }

    if (streakDays >= 7) {
      return "One full week of learning. Great momentum!";
    }

    if (streakDays >= 3) {
      return "Nice streak! Come back tomorrow to keep it going.";
    }

    if (streakDays >= 1) {
      return "Good start! Learn tomorrow to build your streak.";
    }

    return "Complete a lesson today to start your streak.";
  };

  const getStreakLevel = () => {
    if (streakDays >= 30) return "Mythic";
    if (streakDays >= 14) return "Elite";
    if (streakDays >= 7) return "Strong";
    if (streakDays >= 3) return "Growing";
    if (streakDays >= 1) return "Started";
    return "Not started";
  };

  const weekDays = ["M", "T", "W", "T", "F", "S", "S"];

  return (
    <section className="streak-card">
      <div className="streak-header">
        <div>
          <span className="section-kicker">Learning Streak</span>
          <h2>🔥 {streakDays} Day Streak</h2>
        </div>

        <div className="streak-badge">
          {getStreakLevel()}
        </div>
      </div>

      <p className="streak-message">
        {getStreakMessage()}
      </p>

      <div className="streak-week">
        {weekDays.map((day, index) => {
          const active = index < Math.min(streakDays, 7);

          return (
            <div
              key={`${day}-${index}`}
              className={`streak-day ${active ? "active" : ""}`}
            >
              <span>{day}</span>
              <div className="streak-dot">
                {active ? "✓" : ""}
              </div>
            </div>
          );
        })}
      </div>

      <div className="streak-footer">
        <div>
          <strong>{Math.min(streakDays, 7)}/7</strong>
          <span>This week</span>
        </div>

        <div>
          <strong>+25 XP</strong>
          <span>Daily bonus soon</span>
        </div>
      </div>
    </section>
  );
}