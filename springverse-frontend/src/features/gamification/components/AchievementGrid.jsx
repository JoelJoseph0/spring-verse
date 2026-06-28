import AchievementCard from "./AchievementCard";
import { achievements } from "../data/achievements";

export default function AchievementGrid({
  unlockedIds = [],
}) {

  return (
    <section className="achievement-grid-section">
      
      {/* HEADER */}
      <div className="achievement-grid-header">
        <div>
          <span className="section-kicker">Your Progress</span>
          <h2>🏆 Achievements</h2>
        </div>

        <span className="achievement-count">
          {unlockedIds.length}/{achievements.length}
        </span>
      </div>

      {/* GRID */}
      <div className="achievement-grid">
        {achievements.map((achievement) => {
          const unlocked = unlockedIds.includes(achievement.id);

          return (
            <AchievementCard
              key={achievement.id}
              achievement={achievement}
              unlocked={unlocked}
            />
          );
        })}
      </div>

    </section>
  );
}