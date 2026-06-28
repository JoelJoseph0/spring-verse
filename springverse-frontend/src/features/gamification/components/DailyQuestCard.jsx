export default function DailyQuestCard({
completedLessonsToday = 0,
quizzesAnsweredToday = 0,
aiQuestionsToday = 0,
}) {
const quests = [
{
id: 1,
icon: "📘",
title: "Complete 1 Lesson",
description: "Finish one lesson to keep your learning momentum.",
progress: completedLessonsToday,
target: 1,
xp: 50,
color: "blue",
},
{
id: 2,
icon: "🧠",
title: "Answer 1 Quiz",
description: "Test your knowledge with a quick quiz.",
progress: quizzesAnsweredToday,
target: 1,
xp: 25,
color: "purple",
},
{
id: 3,
icon: "🤖",
title: "Ask AI Tutor",
description: "Ask VerseBot one doubt or interview question.",
progress: aiQuestionsToday,
target: 1,
xp: 10,
color: "green",
},
];

const completedCount = quests.filter(
(quest) => quest.progress >= quest.target
).length;

const overallPercent = Math.round(
(completedCount / quests.length) * 100
);

return ( <section className="daily-quest-card">

```
  <div className="daily-quest-top">

    <div>
      <span className="section-kicker">
        DAILY MISSIONS
      </span>

      <h2>
        ⚔️ Quest Board
      </h2>
    </div>

    <div className="quest-circle">
      <strong>
        {overallPercent}%
      </strong>
      <span>Done</span>
    </div>

  </div>

  <div className="quest-list">

    {quests.map((quest) => {
      const safeProgress = Math.min(
        quest.progress,
        quest.target
      );

      const percent = Math.round(
        (safeProgress / quest.target) * 100
      );

      const completed =
        safeProgress >= quest.target;

      return (
        <div
          key={quest.id}
          className={`quest-card ${
            completed ? "completed" : ""
          }`}
        >

          <div className="quest-icon">
            {completed ? "✓" : quest.icon}
          </div>

          <div className="quest-body">

            <div className="quest-row">

              <h3>{quest.title}</h3>

              <span className="quest-xp">
                +{quest.xp} XP
              </span>

            </div>

            <p>{quest.description}</p>

            <div className="quest-progress-row">

              <span>
                {safeProgress}/{quest.target}
              </span>

              <span>
                {percent}%
              </span>

            </div>

            <div className="quest-progress">

              <div
                className="quest-progress-fill"
                style={{
                  width: `${percent}%`,
                }}
              />

            </div>

          </div>

        </div>
      );
    })}
  </div>

  <div className="daily-quest-footer">

    <span>
      Complete all missions and earn bonus XP.
    </span>

    <strong>
      {completedCount === quests.length
        ? "🎉 Quest Complete"
        : `${quests.length - completedCount} Remaining`}
    </strong>

  </div>

</section>

);
}
