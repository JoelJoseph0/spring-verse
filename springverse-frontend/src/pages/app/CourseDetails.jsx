import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getCourseById } from "../../services/apiClient";
import { useUser } from "../../features/auth/context/UserContext";
import "./CourseDetails.css";

export default function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useUser();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id && user) {
      loadCourse();
    }
  }, [id, user]);

  const loadCourse = async () => {
    try {
      setLoading(true);
      const data = await getCourseById(id, user?.currentLevel || 1);
      setCourse(data);
    } catch (error) {
      console.error("Failed to load course:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading course...</p>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="error-container">
        <div className="error-icon">😕</div>
        <h2>Course not found</h2>
        <p>The course you're looking for doesn't exist or has been removed.</p>
        <button className="btn btn-primary" onClick={() => navigate("/courses")}>
          Browse Courses
        </button>
      </div>
    );
  }

  const progressPercent = course.progress || 0;
  const lessonsCompleted = course.lessonsCompleted || 0;
  const totalLessons = course.lessonCount || 0;

  return (
    <div className="course-details-enhanced">
      {/* Back Button */}
      <button className="back-button" onClick={() => navigate("/courses")}>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M12 16l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <span>Back to Courses</span>
      </button>

      {/* Hero Section */}
      <div className="course-hero">
        <div className="hero-background">
          <div className="hero-gradient"></div>
        </div>
        
        <div className="hero-content">
          <div className="hero-badges">
            <span className="badge badge-primary">Level {course.level}</span>
            {course.track && (
              <span className="badge badge-secondary">{course.track}</span>
            )}
          </div>

          <h1 className="heading-xl">{course.title}</h1>
          <p className="hero-description">{course.description}</p>

          <div className="hero-stats">
            <div className="hero-stat">
              <span className="stat-icon">⚡</span>
              <div>
                <strong>{course.xpReward} XP</strong>
                <span>Earn on completion</span>
              </div>
            </div>
            <div className="hero-stat">
              <span className="stat-icon">📚</span>
              <div>
                <strong>{totalLessons} Lessons</strong>
                <span>In this course</span>
              </div>
            </div>
            <div className="hero-stat">
              <span className="stat-icon">⏱️</span>
              <div>
                <strong>{Math.ceil(totalLessons * 15)} min</strong>
                <span>Estimated time</span>
              </div>
            </div>
            <div className="hero-stat">
              <span className="stat-icon">🎯</span>
              <div>
                <strong>{course.difficulty || "Intermediate"}</strong>
                <span>Difficulty</span>
              </div>
            </div>
          </div>

          {/* Progress Bar (if started) */}
          {progressPercent > 0 && (
            <div className="course-progress-section">
              <div className="progress-header">
                <span>Your Progress</span>
                <span>{progressPercent}% Complete</span>
              </div>
              <div className="progress-bar-large">
                <div className="progress-fill" style={{ width: `${progressPercent}%` }}></div>
              </div>
              <div className="progress-stats">
                <span>{lessonsCompleted} of {totalLessons} lessons completed</span>
              </div>
            </div>
          )}

          {/* CTA Button */}
          {course.locked ? (
            <div className="locked-notice">
              <span className="lock-icon">🔒</span>
              <div>
                <strong>Locked Course</strong>
                <p>Reach Level {course.requiredLevel} to unlock this course</p>
              </div>
            </div>
          ) : (
            <button
              className="btn btn-primary btn-lg cta-button"
              onClick={() => navigate(`/learn/${course.id}`)}
            >
              <span>{progressPercent > 0 ? "Continue Learning" : "Start Learning"}</span>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M4 10h12m0 0l-4-4m4 4l-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* What You'll Learn */}
      <div className="content-section">
        <h2 className="section-title">What You'll Learn</h2>
        <div className="learning-outcomes">
          <div className="outcome-item">
            <span className="outcome-icon">✅</span>
            <span>Build production-ready Spring Boot applications</span>
          </div>
          <div className="outcome-item">
            <span className="outcome-icon">✅</span>
            <span>Master REST API development and best practices</span>
          </div>
          <div className="outcome-item">
            <span className="outcome-icon">✅</span>
            <span>Implement authentication and authorization</span>
          </div>
          <div className="outcome-item">
            <span className="outcome-icon">✅</span>
            <span>Work with databases and ORM frameworks</span>
          </div>
          <div className="outcome-item">
            <span className="outcome-icon">✅</span>
            <span>Deploy applications to cloud platforms</span>
          </div>
          <div className="outcome-item">
            <span className="outcome-icon">✅</span>
            <span>Apply testing and debugging techniques</span>
          </div>
        </div>
      </div>

      {/* Course Details */}
      <div className="details-grid">
        <div className="detail-card">
          <div className="detail-icon">🎓</div>
          <h3>Prerequisites</h3>
          <p>Basic knowledge of Java and programming concepts</p>
        </div>
        <div className="detail-card">
          <div className="detail-icon">💻</div>
          <h3>Hands-on Projects</h3>
          <p>Build real-world applications as you learn</p>
        </div>
        <div className="detail-card">
          <div className="detail-icon">🤖</div>
          <h3>AI-Powered Help</h3>
          <p>Get instant answers from our AI tutor</p>
        </div>
      </div>
    </div>
  );
}