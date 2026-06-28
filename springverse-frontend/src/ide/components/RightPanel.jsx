import { VscSparkle, VscSend } from "react-icons/vsc";

export default function RightPanel() {
  return (
    <aside className="right-panel">
      <div className="right-header">
        <span>CHAT</span>
      </div>

      <div className="chat-content">
        <div className="agent-card">
          <div className="agent-icon">
            <VscSparkle />
          </div>

          <div>
            <h4>Build with Agent</h4>
            <p>
              Ask me to create controllers, services, entities, APIs, or Spring
              Boot configuration.
            </p>
          </div>
        </div>
      </div>

      <div className="chat-input">
        <input placeholder="Ask Agent..." />
        <button>
          <VscSend />
        </button>
      </div>
    </aside>
  );
}