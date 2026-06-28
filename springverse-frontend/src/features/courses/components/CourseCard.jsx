import { useNavigate } from "react-router-dom";

export default function CourseCard({ course }) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (course.locked) return;
    navigate(`/courses/${course.id}`);
  };

  return (
    <div
      className={`course-card ${course.locked ? "locked" : ""}`}
      onClick={handleClick}
    >
      {/* Thumbnail */}
      <div className="course-thumb">
        {course.thumbnail ? (
          <img src={course.thumbnail} alt={course.title} />
        ) : (
          <div className="placeholder">📘</div>
        )}
      </div>

      {/* Content */}
      <div className="course-body">

        <h3>{course.title}</h3>

        <p className="course-desc">
          {course.description}
        </p>

        <div className="course-meta">
          <span>🎯 {course.level}</span>
          <span>⚡ {course.xpReward} XP</span>
        </div>

        {/* Lock */}
        {course.locked && (
          <div className="locked-overlay">
            🔒 Locked (Lv {course.requiredLevel})
          </div>
        )}

      </div>
    </div>
  );
}