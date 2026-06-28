import QuizViewer from "../../quiz/components/QuizViewer";

export default function LessonViewer({
  lesson,
  onComplete,
  completing = false,
}) {
  if (!lesson) {
    return (
      <div className="lesson-empty">
        <h2>Select a lesson to start learning 📚</h2>
        <p>
          This course may not have lessons yet. Add lessons under each section
          from backend/API to begin learning.
        </p>
      </div>
    );
  }

  const isCompleted = Boolean(lesson.completed);

  return (
    <div className="lesson-viewer">
      <div className="lesson-header">
        <h2>{lesson.title}</h2>

        <div className="lesson-meta">
          <span>📘 {lesson.type || "THEORY"}</span>
          <span>⚡ {lesson.xpReward || 0} XP</span>
          {isCompleted && <span>✅ Completed</span>}
        </div>
      </div>

      {lesson.markdownContent && (
        <div className="lesson-content">
          <pre>{lesson.markdownContent}</pre>
        </div>
      )}

      {lesson.exampleCode && (
        <div className="lesson-code">
          <div className="lesson-code-header">
            <strong>Example Code</strong>
            <span>{lesson.codeLanguage || "java"}</span>
          </div>

          <pre>{lesson.exampleCode}</pre>
        </div>
      )}

      <QuizViewer lessonId={lesson.id} />

      <div className="lesson-actions">
        <button
          className="primary-btn"
          onClick={() => onComplete?.(lesson.id)}
          disabled={isCompleted || completing}
        >
          {completing
            ? "Completing..."
            : isCompleted
              ? "Completed ✅"
              : "Mark as Complete"}
        </button>
      </div>
    </div>
  );
}