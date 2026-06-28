import { useEffect, useState } from "react";
import { getRoadmap } from "../../services/apiClient";
import { useUser } from "../../features/auth/context/UserContext";
import { useNavigate } from "react-router-dom";
import "./Roadmap.css";

export default function Roadmap() {
  const { user } = useUser();
  const navigate = useNavigate();
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadRoadmap();
    }
  }, [user]);

  const loadRoadmap = async () => {
    try {
      setLoading(true);
      const data = await getRoadmap(user.id);
      setRoadmap(data);
    } catch (error) {
      console.error("Failed to load roadmap:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="roadmap-loading">
        <div className="spinner"></div>
        <p>Loading your learning path...</p>
      </div>
    );
  }

  if (!roadmap) {
    return (
      <div className="roadmap-error">
        <h2>Unable to load roadmap</h2>
      </div>
    );
  }

  const totalCourses = roadmap.tracks.reduce((sum, track) => sum + track.courses.length, 0);
  const completedCourses = roadmap.tracks.reduce((sum, track) => 
    sum + track.courses.filter(c => c.progress === 100).length, 0
  );

  return (
    <div className="roadmap-page-enhanced">
      {/* Header */}
      <div className="roadmap-header">
        <div className="header-content">
          <div className="level-badge-large">
            <span className="level-icon">🏆</span>
            <div className="level-info">
              <strong>Level {roadmap.userLevel}</strong>
              <span>{roadmap.userLevelTitle}</span>
            </div>
          </div>
          <div className="header-text">
            <h1 className="heading-xl gradient-text">Your Learning Roadmap</h1>
            <p className="text-lg">Follow your personalized path to mastery</p>
          </div>
        </div>

        <div className="roadmap-stats">
          <div className="progress-circle">
            <svg width="120" height="120" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="54" fill="none" stroke="rgba(226, 232, 240, 0.3)" strokeWidth="8"/>
              <circle 
                cx="60" 
                cy="60" 
                r="54" 
                fill="none" 
                stroke="url(#gradient)" 
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${(completedCourses / totalCourses) * 339} 339`}
                transform="rotate(-90 60 60)"
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#6366f1"/>
                  <stop offset="100%" stopColor="#8b5cf6"/>
                </linearGradient>
              </defs>
            </svg>
            <div className="progress-text">
              <strong>{Math.round((completedCourses / totalCourses) * 100)}%</strong>
              <span>Complete</span>
            </div>
          </div>
          <div className="stats-details">
            <div className="stat-detail">
              <span className="stat-number">{completedCourses}</span>
              <span className="stat-label">Completed</span>
            </div>
            <div className="stat-detail">
              <span className="stat-number">{totalCourses - completedCourses}</span>
              <span className="stat-label">Remaining</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tracks */}
      <div className="roadmap-tracks">
        {roadmap.tracks.map((track, trackIndex) => {
          const trackCompleted = track.courses.filter(c => c.progress === 100).length;
          const trackTotal = track.courses.length;
          const trackProgress = Math.round((trackCompleted / trackTotal) * 100);

          return (
            <div key={track.track} className="track-section" style={{ animationDelay: `${trackIndex * 0.1}s` }}>
              <div className="track-header">
                <div className="track-title">
                  <span className="track-icon">{track.trackIcon}</span>
                  <div>
                    <h2>{track.trackTitle}</h2>
                    <p className="track-subtitle">{track.courses.length} courses in this track</p>
                  </div>
                </div>
                <div className="track-progress-badge">
                  <span className="progress-text">{trackProgress}%</span>
                  <div className="mini-progress-bar">
                    <div className="mini-progress-fill" style={{ width: `${trackProgress}%` }}></div>
                  </div>
                </div>
              </div>

              <div className="course-path">
                {track.courses.map((course, courseIndex) => {
                  const isCompleted = course.progress === 100;
                  const isInProgress = course.progress > 0 && course.progress < 100;
                  const isLocked = course.locked;
                  const isAvailable = !isLocked && !isCompleted;

                  return (
                    <div key={course.id} className="course-node-wrapper">
                      {courseIndex > 0 && (
                        <div className={`path-connector ${isCompleted ? 'completed' : ''}`}></div>
                      )}
                      <div
                        className={`course-node ${isCompleted ? 'completed' : ''} ${isInProgress ? 'in-progress' : ''} ${isLocked ? 'locked' : ''} ${isAvailable ? 'available' : ''}`}
                        onClick={() => !isLocked && navigate(`/courses/${course.id}`)}
                      >
                        <div className="node-status">
                          {isCompleted && <span>✓</span>}
                          {isInProgress && <span>⚡</span>}
                          {isLocked && <span>🔒</span>}
                          {isAvailable && <span>{courseIndex + 1}</span>}
                        </div>
                        <div className="node-content">
                          <h3>{course.title}</h3>
                          <div className="node-meta">
                            <span>⚡ {course.xpReward} XP</span>
                            {course.level && <span>Level {course.level}</span>}
                          </div>
                          {isInProgress && (
                            <div className="node-progress">
                              <div className="node-progress-bar">
                                <div className="node-progress-fill" style={{ width: `${course.progress}%` }}></div>
                              </div>
                              <span className="node-progress-text">{course.progress}%</span>
                            </div>
                          )}
                        </div>
                        {!isLocked && (
                          <div className="node-action">
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                              <path d="M8 4l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}