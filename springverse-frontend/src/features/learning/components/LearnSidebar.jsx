export default function LearnSidebar({
  sections = [],
  activeLesson,
  onSelect,
}) {
  const totalLessons = sections.reduce(
    (acc, section) => acc + (section.lessons?.length || 0),
    0
  );

  const completedLessons = sections.reduce(
    (acc, section) =>
      acc +
      (section.lessons?.filter((lesson) => lesson.completed).length || 0),
    0
  );

  const progress =
    totalLessons > 0
      ? Math.round((completedLessons / totalLessons) * 100)
      : 0;

  return (
    <aside className="learn-sidebar">

      {/* HEADER */}
      <div className="sidebar-hero">

        <div className="sidebar-icon">
          🚀
        </div>

        <h2>Learning Journey</h2>

        <p>
          {completedLessons} of {totalLessons} lessons completed
        </p>

        <div className="sidebar-progress">
          <div
            className="sidebar-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        <span className="sidebar-progress-text">
          {progress}% Complete
        </span>

      </div>

      {/* CONTENT */}
      <div className="sidebar-sections">

        {sections.map((section) => {
          const completed =
            section.lessons?.filter(
              (lesson) => lesson.completed
            ).length || 0;

          return (
            <div
              key={section.id}
              className="section-card"
            >
              <div className="section-header">

                <div>
                  <h4>{section.title}</h4>

                  <p>
                    {completed}/
                    {section.lessons?.length || 0}
                    {" "}completed
                  </p>
                </div>

                <span className="section-badge">
                  {section.lessons?.length || 0}
                </span>

              </div>

              <div className="lesson-list">

                {section.lessons?.map((lesson) => (
                  <button
                    key={lesson.id}
                    className={`lesson-card
                      ${
                        activeLesson?.id === lesson.id
                          ? "active"
                          : ""
                      }
                      ${
                        lesson.completed
                          ? "completed"
                          : ""
                      }`}
                    onClick={() => onSelect(lesson)}
                  >

                    <div className="lesson-status">

                      {lesson.completed
                        ? "✓"
                        : activeLesson?.id === lesson.id
                        ? "▶"
                        : "○"}

                    </div>

                    <span>
                      {lesson.title}
                    </span>

                  </button>
                ))}

              </div>

            </div>
          );
        })}
      </div>
    </aside>
  );
}