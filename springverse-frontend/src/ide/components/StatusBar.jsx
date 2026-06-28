import { VscCheckAll, VscError, VscWarning } from "react-icons/vsc";

export default function StatusBar() {
  return (
    <footer className="status-bar">
      <div className="status-left">
        <span>main</span>
        <span>
          <VscError /> 0
        </span>
        <span>
          <VscWarning /> 0
        </span>
      </div>

      <div className="status-right">
        <span>Ln 12, Col 5</span>
        <span>Spaces: 2</span>
        <span>UTF-8</span>
        <span>CRLF</span>
        <span>XML</span>
        <span>
          <VscCheckAll /> Prettier
        </span>
      </div>
    </footer>
  );
}