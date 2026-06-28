import { VscChevronDown, VscClose, VscTerminalPowershell } from "react-icons/vsc";

export default function BottomPanel() {
  return (
    <section className="bottom-panel">
      <div className="panel-tabs">
        <div className="panel-left-tabs">
          <button>PROBLEMS</button>
          <button>OUTPUT</button>
          <button>DEBUG CONSOLE</button>
          <button className="active">TERMINAL</button>
        </div>

        <div className="panel-actions">
          <VscChevronDown />
          <VscClose />
        </div>
      </div>

      <div className="terminal-area">
        <div className="terminal-toolbar">
          <VscTerminalPowershell />
          <span>powershell</span>
        </div>

        <div className="terminal">
          <p>
            <span className="terminal-path">PS C:\Projects\Agents</span>
            <span className="terminal-caret">&gt;</span> mvn spring-boot:run
          </p>
          <p className="terminal-muted">[INFO] Scanning for projects...</p>
          <p className="terminal-success">[INFO] Started JobSearchAiApplication</p>
        </div>
      </div>
    </section>
  );
}