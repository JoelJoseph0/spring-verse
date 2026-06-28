import { useState, useEffect } from "react";
import { useUser } from "../../auth/context/UserContext";
import { useNotifications } from "../../gamification/context/NotificationContext";
import Editor from '@monaco-editor/react';

export default function CodingChallenge({ challenge, onComplete }) {
  const { user } = useUser();
  const { showXpGain, showSuccess, showError } = useNotifications();
  
  const [code, setCode] = useState(challenge.starterCode || "");
  const [output, setOutput] = useState("");
  const [running, setRunning] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [testResults, setTestResults] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  const handleRunTests = async () => {
    setRunning(true);
    setOutput("Running tests...\n");

    try {
      const response = await fetch("http://localhost:8087/api/challenges/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          challengeId: challenge.id,
          userId: user?.id,
          code,
          language: challenge.language,
        }),
      });

      const result = await response.json();
      setTestResults(result);

      let outputText = `\n${result.feedback}\n\n`;
      outputText += `Tests Passed: ${result.passedTests}/${result.totalTests}\n\n`;

      result.testResults.forEach((test, index) => {
        outputText += `Test ${index + 1}: ${test.description || `Test case ${index + 1}`}\n`;
        outputText += `  Input: ${test.input}\n`;
        outputText += `  Expected: ${test.expectedOutput}\n`;
        outputText += `  Got: ${test.actualOutput}\n`;
        outputText += `  Status: ${test.passed ? '✅ PASSED' : '❌ FAILED'}\n\n`;
      });

      setOutput(outputText);

      if (result.allTestsPassed) {
        showSuccess("Challenge completed! All tests passed! 🎉");
        if (result.xpEarned > 0) {
          showXpGain(result.xpEarned, "Challenge Complete");
        }
        if (onComplete) onComplete(result);
      } else {
        showError(`${result.passedTests}/${result.totalTests} tests passed. Keep trying!`);
      }
    } catch (error) {
      setOutput("Error running tests. Please try again.");
      showError("Failed to run tests");
    } finally {
      setRunning(false);
    }
  };

  const resetCode = () => {
    setCode(challenge.starterCode || "");
    setOutput("");
    setTestResults(null);
  };

  return (
    <div className="coding-challenge-container">
      {/* Challenge Header */}
      <div className="challenge-header">
        <div className="challenge-header-main">
          <div>
            <div className="challenge-badges">
              <span className={`difficulty-badge ${challenge.difficulty.toLowerCase()}`}>
                {challenge.difficulty}
              </span>
              <span className="language-badge">{challenge.language}</span>
              <span className="xp-badge">⚡ {challenge.xpReward} XP</span>
            </div>
            <h2>{challenge.title}</h2>
            <p className="challenge-description">{challenge.description}</p>
          </div>
          {challenge.timeLimit && (
            <div className="time-limit-badge">
              ⏱️ {challenge.timeLimit} min
            </div>
          )}
        </div>
      </div>

      {/* Split View: Instructions + Code */}
      <div className="challenge-workspace">
        
        {/* Left Panel: Instructions */}
        <div className="challenge-instructions-panel">
          <div className="instructions-content">
            <h3>📋 Instructions</h3>
            <div className="instructions-text">
              {challenge.instructions.split('\n').map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>

            {challenge.visibleTestCases && challenge.visibleTestCases.length > 0 && (
              <div className="test-cases-section">
                <h4>Test Cases</h4>
                {challenge.visibleTestCases.map((testCase, index) => (
                  <div key={index} className="test-case-card">
                    <strong>Example {index + 1}:</strong>
                    <div className="test-case-detail">
                      <div>
                        <label>Input:</label>
                        <code>{testCase.input}</code>
                      </div>
                      <div>
                        <label>Expected Output:</label>
                        <code>{testCase.expectedOutput}</code>
                      </div>
                      {testCase.description && (
                        <p className="test-description">{testCase.description}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {challenge.hint && (
              <div className="hint-section">
                <button 
                  className="hint-toggle-btn"
                  onClick={() => setShowHint(!showHint)}
                >
                  💡 {showHint ? 'Hide' : 'Show'} Hint
                </button>
                {showHint && (
                  <div className="hint-content">
                    {challenge.hint}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Panel: Code Editor + Output */}
        <div className="challenge-code-panel">
          
          {/* Code Editor */}
          <div className="code-editor-section">
            <div className="editor-toolbar">
              <span className="editor-title">✏️ Your Code</span>
              <div className="editor-actions">
                <button onClick={resetCode} className="btn-editor-action">
                  Reset Code
                </button>
                <button 
                  onClick={handleRunTests} 
                  className="btn-run-tests"
                  disabled={running}
                >
                  {running ? '⏳ Running...' : '▶️ Run Tests'}
                </button>
              </div>
            </div>

            <div className="monaco-editor-wrapper">
              <Editor
                height="400px"
                language={challenge.language}
                value={code}
                onChange={setCode}
                theme="vs-dark"
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  lineNumbers: "on",
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                  tabSize: 2,
                }}
              />
            </div>
          </div>

          {/* Test Output */}
          <div className="test-output-section">
            <div className="output-header">
              <span>📊 Test Output</span>
              {testResults && (
                <span className={`test-status ${testResults.allTestsPassed ? 'success' : 'failed'}`}>
                  {testResults.allTestsPassed ? '✅ All Tests Passed' : '❌ Some Tests Failed'}
                </span>
              )}
            </div>
            <pre className="output-console">
              {output || "Run your code to see test results here..."}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
