import { useEffect, useState } from "react";
import { useUser } from "../../features/auth/context/UserContext";
import { getLeaderboard } from "../../services/apiClient";

export default function Leaderboard() {
  const { user } = useUser();
  const [leaderboardData, setLeaderboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.id) {
      loadLeaderboard();
    }
  }, [user?.id]);

  const loadLeaderboard = async () => {
    try {
      setLoading(true);
      const data = await getLeaderboard(user.id, 50);
      setLeaderboardData(data);
    } catch (error) {
      console.error("Failed to load leaderboard:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="leaderboard-loading">
        <h2>Loading leaderboard...</h2>
      </div>
    );
  }

  if (!leaderboardData) {
    return (
      <div className="leaderboard-error">
        <h2>Failed to load leaderboard</h2>
      </div>
    );
  }

  const getRankBadge = (rank) => {
    if (rank === 1) return "🥇";
    if (rank === 2) return "🥈";
    if (rank === 3) return "🥉";
    return `#${rank}`;
  };

  const getRankClass = (rank) => {
    if (rank === 1) return "gold";
    if (rank === 2) return "silver";
    if (rank === 3) return "bronze";
    return "";
  };

  return (
    <div className="leaderboard-page">
      <div className="leaderboard-header">
        <h1>🏅 Global Leaderboard</h1>
        <p>Compete with learners worldwide and climb to the top!</p>
      </div>

      <div className="leaderboard-container">
        {/* Current User Banner */}
        <div className="current-user-banner">
          <div className="banner-content">
            <span className="user-rank-large">
              {getRankBadge(leaderboardData.currentUserRank)}
            </span>
            <div>
              <h3>Your Rank</h3>
              <p>
                #{leaderboardData.currentUserRank} of {leaderboardData.totalUsers} learners
              </p>
            </div>
          </div>
          <div className="user-xp-display">
            <strong>{user.totalXp} XP</strong>
            <small>Level {user.currentLevel}</small>
          </div>
        </div>

        {/* Leaderboard Table */}
        <div className="leaderboard-table">
          <div className="table-header">
            <span>Rank</span>
            <span>Learner</span>
            <span>Level</span>
            <span>Streak</span>
            <span>Total XP</span>
          </div>

          <div className="table-body">
            {leaderboardData.entries.map((entry) => (
              <div
                key={entry.userId}
                className={`leaderboard-row ${getRankClass(entry.rank)} ${
                  entry.isCurrentUser ? "current-user" : ""
                }`}
              >
                <span className="rank-cell">
                  {getRankBadge(entry.rank)}
                </span>

                <div className="user-cell">
                  <div className="user-avatar">
                    {entry.displayName.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <strong>{entry.displayName}</strong>
                    {entry.isCurrentUser && (
                      <span className="you-badge">YOU</span>
                    )}
                  </div>
                </div>

                <div className="level-cell">
                  <span className="level-badge">Lv {entry.currentLevel}</span>
                  <small>{entry.currentLevelTitle}</small>
                </div>

                <span className="streak-cell">
                  🔥 {entry.streakDays}
                </span>

                <span className="xp-cell">
                  <strong>{entry.totalXp.toLocaleString()}</strong> XP
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
