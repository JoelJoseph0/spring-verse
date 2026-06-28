import { useState } from "react";
import { askAI, recordAiQuestion } from "../../../services/apiClient";
import { useUser } from "../../auth/context/UserContext";

export default function AITutor({ currentLesson = null }) {
  const { user } = useUser();
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message.trim() || loading) return;

    const currentMessage = message.trim();

    // Add context if lesson is available
    const contextualMessage = currentLesson
      ? `I'm currently learning: "${currentLesson.title}". ${currentMessage}`
      : currentMessage;

    setChat((prev) => [
      ...prev,
      {
        role: "user",
        text: currentMessage,
      },
    ]);

    setMessage("");

    try {
      setLoading(true);

      const response = await askAI(contextualMessage);

      setChat((prev) => [
        ...prev,
        {
          role: "ai",
          text: response,
        },
      ]);

      // Track AI question for daily quest
      if (user?.id) {
        try {
          await recordAiQuestion(user.id);
        } catch (error) {
          console.error("Failed to record AI question:", error);
        }
      }
    } catch (error) {
      console.error(error);

      setChat((prev) => [
        ...prev,
        {
          role: "ai",
          text: "AI is not available right now. Please check the backend AI configuration.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const getSuggestedQuestions = () => {
    if (currentLesson) {
      return [
        `Explain ${currentLesson.title} in simple terms`,
        "What are the key concepts here?",
        "Give me a real-world example",
        "What are common mistakes to avoid?",
      ];
    }
    return [
      "What is Spring Boot?",
      "Explain dependency injection",
      "How do REST APIs work?",
      "What is Spring AI?",
    ];
  };

  return (
    <aside className="ai-tutor">
      <div className="ai-header">
        <div>
          <h3>🤖 AI Tutor</h3>
          <p>
            {currentLesson
              ? `Ask about: ${currentLesson.title}`
              : "Ask doubts while learning"}
          </p>
        </div>
      </div>

      <div className="ai-chat">
        {!chat.length && (
          <div className="ai-welcome">
            <div className="ai-welcome-icon">✨</div>
            <h4>Need help?</h4>
            <p>
              Ask about Java, Spring Boot, REST APIs, JPA, or the current lesson.
            </p>

            <div className="suggested-questions">
              <small>Suggested questions:</small>
              {getSuggestedQuestions().map((question, index) => (
                <button
                  key={index}
                  className="suggested-question"
                  onClick={() => setMessage(question)}
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        )}

        {chat.map((msg, index) => (
          <div
            key={index}
            className={`chat-bubble ${msg.role}`}
          >
            {msg.text}
          </div>
        ))}

        {loading && (
          <div className="chat-bubble ai typing">
            <span className="typing-dot"></span>
            <span className="typing-dot"></span>
            <span className="typing-dot"></span>
          </div>
        )}
      </div>

      <div className="ai-input">
        <input
          type="text"
          placeholder="Ask AI Tutor..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") sendMessage();
          }}
        />

        <button
          onClick={sendMessage}
          disabled={loading || !message.trim()}
        >
          {loading ? "..." : "Send"}
        </button>
      </div>
    </aside>
  );
}