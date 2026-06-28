export default function XpBar({
  xp = 0,
  xpToNext = 0,
  percent = 0,
  level = 1
}) {
  return (
    <div className="xp-bar">

      <div className="xp-header">
        <span>Level {level}</span>
        <span>{xp} XP</span>
      </div>

      <div className="xp-progress">
        <div
          className="xp-fill"
          style={{ width: `${percent}%` }}
        />
      </div>

      <div className="xp-footer">
        {xpToNext > 0
          ? `${xpToNext} XP to next level`
          : "Max level reached 🎉"}
      </div>

    </div>
  );
}