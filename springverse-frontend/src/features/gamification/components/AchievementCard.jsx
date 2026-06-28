export default function AchievementCard({ achievement, unlocked = false }) {
  if (!achievement) return null;

  return (
    <div className={`achievement-card ${unlocked ? "unlocked" : "locked"}`}>
      
      {/* TOP SECTION */}
      <div className="achievement-card-top">
        <div className="achievement-icon-wrap">
          <span className="achievement-icon">
            {unlocked ? achievement.icon : "🔒"}
          </span>
        </div>

        <span className={`achievement-state ${unlocked ? "yes" : "no"}`}>
          {unlocked ? "Unlocked" : "Locked"}
        </span>
      </div>

      {/* BODY */}
      <div className="achievement-body">
        <h3>{achievement.title}</h3>
        <p>{achievement.description}</p>
      </div>

      {/* FOOTER */}
      <div className="achievement-footer">
        <div className="achievement-reward">
          <span>Reward</span>
          <strong>+{achievement.xpReward || 0} XP</strong>
        </div>

        {achievement.category && (
          <div className="achievement-category">
            {achievement.category}
          </div>
        )}
      </div>

    </div>
  );
}