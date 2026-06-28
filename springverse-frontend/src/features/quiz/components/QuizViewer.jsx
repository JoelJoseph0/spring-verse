import { useEffect, useState } from "react";

import QuizOption from "./QuizOption";
import { getQuizzes, checkAnswer } from "../../../services/apiClient";
import { useUser } from "../../auth/context/UserContext";

export default function QuizViewer({ lessonId }) {
  const { user, refreshUser } = useUser();

  const [quizzes, setQuizzes] = useState([]);
  const [selectedOptions, setSelectedOptions] = useState({});
  const [results, setResults] = useState({});
  const [loading, setLoading] = useState(false);
  const [submittingQuizId, setSubmittingQuizId] = useState(null);

  useEffect(() => {
    if (lessonId) {
      loadQuizzes();
    }
  }, [lessonId]);

  const loadQuizzes = async () => {
    try {
      setLoading(true);
      setSelectedOptions({});
      setResults({});

      const data = await getQuizzes(lessonId);
      setQuizzes(data || []);
    } catch (error) {
      console.error("Failed to load quizzes:", error);
      setQuizzes([]);
    } finally {
      setLoading(false);
    }
  };

  const selectOption = (quizId, optionId) => {
    if (results[quizId]) return;

    setSelectedOptions((prev) => ({
      ...prev,
      [quizId]: optionId,
    }));
  };

  const submitAnswer = async (quizId) => {
    const selectedOptionId = selectedOptions[quizId];

    if (!selectedOptionId) {
      alert("Please select an option");
      return;
    }

    try {
      setSubmittingQuizId(quizId);

      const result = await checkAnswer(lessonId, {
        quizId,
        selectedOptionId,
        userId: user?.id,
      });

      setResults((prev) => ({
        ...prev,
        [quizId]: result,
      }));

      if (result?.xpEarned > 0) {
        await refreshUser();
      }
    } catch (error) {
      console.error("Failed to submit quiz answer:", error);
      alert("Failed to submit answer");
    } finally {
      setSubmittingQuizId(null);
    }
  };

  if (loading) {
    return (
      <div className="quiz-card">
        <h3>Quiz</h3>
        <p>Loading quizzes...</p>
      </div>
    );
  }

  if (!quizzes.length) {
    return null;
  }

  return (
    <div className="quiz-section" style={{ marginTop: "24px" }}>
      <h3 style={{ marginBottom: "16px" }}>🧠 Quick Quiz</h3>

      {quizzes.map((quiz, index) => {
        const selected = selectedOptions[quiz.id];
        const result = results[quiz.id];
        const answered = Boolean(result);

        return (
          <div
            key={quiz.id}
            className="quiz-card"
            style={{
              padding: "22px",
              borderRadius: "20px",
              background: "#ffffff",
              border: "1px solid #e2e8f0",
              boxShadow: "0 4px 12px rgba(15, 23, 42, 0.06)",
              marginBottom: "18px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: "12px",
                marginBottom: "16px",
              }}
            >
              <h4 style={{ margin: 0 }}>
                {index + 1}. {quiz.question}
              </h4>

              <span
                style={{
                  whiteSpace: "nowrap",
                  color: "#4f46e5",
                  fontWeight: 800,
                }}
              >
                ⚡ {quiz.xpReward} XP
              </span>
            </div>

            <div
              style={{
                display: "grid",
                gap: "10px",
              }}
            >
              {quiz.options?.map((option) => (
                <QuizOption
                  key={option.id}
                  option={option}
                  selected={selected}
                  disabled={answered}
                  result={result}
                  onSelect={(optionId) => selectOption(quiz.id, optionId)}
                />
              ))}
            </div>

            {!answered && (
              <button
                className="primary-btn"
                style={{ marginTop: "16px" }}
                disabled={submittingQuizId === quiz.id}
                onClick={() => submitAnswer(quiz.id)}
              >
                {submittingQuizId === quiz.id ? "Checking..." : "Submit Answer"}
              </button>
            )}

            {answered && (
              <div
                style={{
                  marginTop: "16px",
                  padding: "14px 16px",
                  borderRadius: "12px",
                  background: result.correct ? "#dcfce7" : "#fee2e2",
                  color: result.correct ? "#166534" : "#991b1b",
                }}
              >
                <div style={{ fontWeight: 800, marginBottom: "8px" }}>
                  {result.correct
                    ? `✅ Correct! +${result.xpEarned} XP earned`
                    : "❌ Wrong answer"}
                </div>
                {result.explanation && (
                  <div style={{ 
                    fontSize: "0.9rem", 
                    lineHeight: "1.5",
                    marginTop: "8px",
                    paddingTop: "8px",
                    borderTop: `1px solid ${result.correct ? "#86efac" : "#fca5a5"}`,
                    fontWeight: 400
                  }}>
                    💡 {result.explanation}
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}