import { useEffect, useState } from "react";
import { useUser } from "../../features/auth/context/UserContext";
import { 
  getDailyQuests, 
  getUserAchievements, 
  getLeaderboard,
  getCourseProgress 
} from "../../services/apiClient";
import PlayerCard from "../../features/gamification/components/PlayerCard";
import DailyQuestCard from "../../features/gamification/components/DailyQuestCard";
import AchievementGrid from "../../features/gamification/components/AchievementGrid";
import { Link } from "react-router-dom";
import "./Dashboard.css";

export default function Dashboard() {
  const { user } = useUser();
  const [dailyQuests, setDailyQuests] = useState(null);
  const [achievements, setAchievements] = useState({ unlockedIds: [] });
  const [leaderboard, setLeaderboard] = useState(null);
  const [stats, setStats] = useState(null);
  const [recentActivity, setRecentActivity] = useState([]);

  useEffect(() => {
    if (user?.id) {
      loadDashboardData();
    }
  }, [user?.id]);

  const loadDashboardData = async () => {
    try {
      const [questsData, achievementsData, leaderboardData] = await Promise.all([
        getDailyQuests(user.id),
        getUserAchievements(user.id),
        getLeaderboard(user.id, 5),
      ]);

      setDailyQuests(questsData);
      setAchievements(achievementsData);
      setLeaderboard(leaderboardData);

      // Calculate user stats
      setStats({
        lessonsCompleted: 0, // Will be calculated from progress
        currentStreak: user.streakDays || 0,
        totalXp: user.totalXp || 0,
        achievementsUnlocked: achievementsData.unlockedIds.length,
      });

      // Mock recent activity
      setRecentActivity([
        { id: 1, type: "lesson", title: "REST API Basics", xp: 50, time: "2 hours ago" },
        { id: 2, type: "achievement", title: "First Steps", xp: 100, time: "Yesterday" },
        { id: 3, type: "quiz", title: "Spring Boot Quiz", xp: 25, time: "2 days ago" },
      ]);
    } catch (error) {
      console.error("Failed to load dashboard data:", error);
    }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  if (!user) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <h2>Loading your dashboard...</h2>
      </div>
    );
  }

  return (
    <div className="dashboard-enhanced">
      {/* Animated Background */}
      <div className="dashboard-background">
        <div className="gradient-orb-dash orb-1"></div>
        <div className="gradient-orb-dash orb-2"></div>
        <div className="grid-pattern"></div>
      </div>

      {/* Welcome Section */}
      <div className="dashboard-welcome">
        <div className="welcome-content">
          <div className="welcome-text">
            <span className="welcome-greeting">{getGreeting()},</span>
            <h1 className="welcome-name">{user.displayName || user.username}! 👋</h1>
            <p className="welcome-subtitle">Ready to level up your Spring Boot skills today?</p>
          </div>
          <div className="welcome-actions">
            <Link to="/courses" className="welcome-btn primary">
              <span>Continue Learning</span>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M4 10h12m0 0l-4-4m4 4l-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
            <Link to="/roadmap" className="welcome-btn secondary">
              <span>View Roadmap</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Overview Bar */}
      {stats && (
        <div className="stats-overview">
          <div className="stat-card-mini animated">
            <div className="stat-icon-wrapper fire">
              <span className="stat-icon">🔥</span>
            </div>
            <div className="stat-content">
              <strong className="stat-value">{stats.currentStreak}</strong>
              <span className="stat-label">Day Streak</span>
            </div>
            <div className="stat-trend up">+{stats.currentStreak > 0 ? 1 : 0}</div>
          </div>

          <div className="stat-card-mini animated" style={{ animationDelay: "0.1s" }}>
            <div className="stat-icon-wrapper xp">
              <span className="stat-icon">⚡</span>
            </div>
            <div className="stat-content">
              <strong className="stat-value">{stats.totalXp.toLocaleString()}</strong>
              <span className="stat-label">Total XP</span>
            </div>
            <div className="stat-progress">
              <div className="stat-progress-fill" style={{ width: "65%" }}></div>
            </div>
          </div>

          <div className="stat-card-mini animated" style={{ animationDelay: "0.2s" }}>
            <div className="stat-icon-wrapper achievement">
              <span className="stat-icon">🏆</span>
            </div>
            <div className="stat-content">
              <strong className="stat-value">{stats.achievementsUnlocked}</strong>
              <span className="stat-label">Achievements</span>
            </div>
            <div className="stat-badge">+{stats.achievementsUnlocked}</div>
          </div>

          <div className="stat-card-mini animated" style={{ animationDelay: "0.3s" }}>
            <div className="stat-icon-wrapper lessons">
              <span className="stat-icon">📚</span>
            </div>
            <div className="stat-content">
              <strong className="stat-value">{stats.lessonsCompleted}</strong>
              <span className="stat-label">Lessons Done</span>
            </div>
            <div className="stat-chart">
              <div className="mini-bar" style={{ height: "40%" }}></div>
              <div className="mini-bar" style={{ height: "65%" }}></div>
              <div className="mini-bar" style={{ height: "80%" }}></div>
              <div className="mini-bar" style={{ height: "100%" }}></div>
            </div>
          </div>
        </div>
      )}

      <div className="dashboard-layout">
        {/* Main Content Area */}
        <div className="dashboard-main">
          {/* Player Card */}
          <div className="section-card animated">
            <PlayerCard user={user} />
          </div>

          {/* Daily Quests */}
          {dailyQuests && (
            <div className="section-card animated" style={{ animationDelay: "0.1s" }}>
              <DailyQuestCard
                completedLessonsToday={dailyQuests.quests.find(q => q.id === "lesson")?.progress || 0}
                quizzesAnsweredToday={dailyQuests.quests.find(q => q.id === "quiz")?.progress || 0}
                aiQuestionsToday={dailyQuests.quests.find(q => q.id === "ai")?.progress || 0}
              />
            </div>
          )}

          {/* Recent Activity */}
          <div className="section-card animated" style={{ animationDelay: "0.2s" }}>
            <div className="card-header">
              <h3>📈 Recent Activity</h3>
              <Link to="/courses" className="view-more-link">View All</Link>
            </div>
            <div className="activity-list">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="activity-item">
                  <div className="activity-icon">
                    {activity.type === "lesson" && "📘"}
                    {activity.type === "achievement" && "🏆"}
                    {activity.type === "quiz" && "🧠"}
                  </div>
                  <div className="activity-details">
                    <strong>{activity.title}</strong>
                    <span className="activity-time">{activity.time}</span>
                  </div>
                  <div className="activity-xp">+{activity.xp} XP</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="dashboard-sidebar">
          {/* Leaderboard Preview */}
          {leaderboard && (
            <div className="section-card animated">
              <div className="card-header">
                <h3>🏅 Leaderboard</h3>
                <Link to="/leaderboard" className="view-more-link">
                  View All →
                </Link>
              </div>

              <div className="leaderboard-mini">
                {leaderboard.entries.slice(0, 5).map((entry, index) => (
                  <div
                    key={entry.userId}
                    className={`leaderboard-item ${
                      entry.isCurrentUser ? "current-user" : ""
                    } ${index === 0 ? "gold" : index === 1 ? "silver" : index === 2 ? "bronze" : ""}`}
                  >
                    <span className="rank-badge">
                      {index === 0 && "🥇"}
                      {index === 1 && "🥈"}
                      {index === 2 && "🥉"}
                      {index > 2 && `#${entry.rank}`}
                    </span>
                    <div className="user-avatar-mini">
                      {entry.displayName.charAt(0).toUpperCase()}
                    </div>
                    <div className="user-info-mini">
                      <strong>{entry.displayName}</strong>
                      <small>Level {entry.currentLevel}</small>
                    </div>
                    <span className="xp-mini">{entry.totalXp} XP</span>
                  </div>
                ))}
              </div>

              <div className="leaderboard-footer">
                <div className="your-rank">
                  Your Rank: <strong>#{leaderboard.currentUserRank}</strong> of {leaderboard.totalUsers}
                </div>
              </div>
            </div>
          )}

          {/* Quick Actions */}
          <div className="section-card animated" style={{ animationDelay: "0.1s" }}>
            <div className="card-header">
              <h3>🚀 Quick Actions</h3>
            </div>
            
            <div className="quick-actions-grid">
              <Link to="/roadmap" className="quick-action-btn">
                <div className="action-icon">🗺️</div>
                <span>Roadmap</span>
              </Link>

              <Link to="/courses" className="quick-action-btn">
                <div className="action-icon">📖</div>
                <span>Courses</span>
              </Link>

              <Link to="/leaderboard" className="quick-action-btn">
                <div className="action-icon">🏆</div>
                <span>Rankings</span>
              </Link>

              <Link to="/profile" className="quick-action-btn">
                <div className="action-icon">⚙️</div>
                <span>Settings</span>
              </Link>
            </div>
          </div>

          {/* Achievements Preview */}
          <div className="section-card animated" style={{ animationDelay: "0.2s" }}>
            <AchievementGrid unlockedIds={achievements.unlockedIds} />
          </div>
        </div>
      </div>
    </div>
  );
}
