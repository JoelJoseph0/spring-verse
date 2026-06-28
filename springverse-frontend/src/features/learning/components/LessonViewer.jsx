import QuizViewer from "../../quiz/components/QuizViewer";

export default function LessonViewer({
  lesson,
  onComplete,
  completing = false,
}) {
  if (!lesson) {
    return (
      <div className="lesson-empty">
        <div className="lesson-empty-card">
          <div className="empty-icon">📚</div>
          <h2>Select a lesson to start learning</h2>
          <p>
            Choose a lesson from the course content panel to begin.
          </p>
        </div>
      </div>
    );
  }

  const isCompleted = Boolean(lesson.completed);

  return (
    <section className="lesson-viewer">
      <div className="lesson-hero">
        <div>
          <span className="lesson-kicker">Current Lesson</span>
          <h1>{lesson.title}</h1>
        </div>

        {isCompleted && (
          <div className="completed-pill">
            ✓ Completed
          </div>
        )}
      </div>

      <div className="lesson-meta">
        <span>📘 {lesson.type || "THEORY"}</span>
        <span>⚡ {lesson.xpReward || 0} XP</span>
        <span>🧠 Java Learning Path</span>
      </div>

      {lesson.markdownContent && (
        <article className="lesson-content premium-content">
          <pre>{lesson.markdownContent}</pre>
        </article>
      )}

      {lesson.exampleCode && (
        <div className="lesson-code premium-code">
          <div className="lesson-code-header">
            <div>
              <span className="code-dot red" />
              <span className="code-dot yellow" />
              <span className="code-dot green" />
            </div>

            <strong>{lesson.codeLanguage || "java"}</strong>
          </div>

          <pre>{lesson.exampleCode}</pre>
        </div>
      )}

      <QuizViewer lessonId={lesson.id} />

      <div className="lesson-actions">
        <button
          className="primary-btn complete-btn"
          onClick={() => onComplete?.(lesson.id)}
          disabled={isCompleted || completing}
        >
          {completing
            ? "Completing..."
            : isCompleted
              ? "Lesson Completed ✓"
              : "Mark Lesson as Complete"}
        </button>
      </div>
    </section>
  );
}