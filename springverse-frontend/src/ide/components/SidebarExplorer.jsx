import {
  VscChevronDown,
  VscChevronRight,
  VscFolder,
  VscFileCode,
  VscJson,
} from "react-icons/vsc";

export default function SidebarExplorer() {
  return (
    <aside className="sidebar">
      <div className="sidebar-title">EXPLORER</div>

      <div className="explorer-section">
        <div className="explorer-heading">
          <VscChevronDown />
          <span>SPRINGBOOT</span>
        </div>

        <div className="tree">
          <div className="tree-item">
            <VscChevronRight />
            <VscFolder className="folder-icon" />
            <span>.idea</span>
          </div>

          <div className="tree-item">
            <VscChevronRight />
            <VscFolder className="folder-icon" />
            <span>.mvn</span>
          </div>

          <div className="tree-item">
            <VscChevronDown />
            <VscFolder className="folder-icon" />
            <span>src</span>
          </div>

          <div className="tree-item nested">
            <VscChevronRight />
            <VscFolder className="folder-icon" />
            <span>main</span>
          </div>

          <div className="tree-item nested">
            <VscChevronRight />
            <VscFolder className="folder-icon" />
            <span>test</span>
          </div>

          <div className="tree-item active">
            <span className="tree-indent" />
            <VscFileCode className="xml-icon" />
            <span>pom.xml</span>
          </div>

          <div className="tree-item">
            <span className="tree-indent" />
            <VscJson className="json-icon" />
            <span>package.json</span>
          </div>
        </div>
      </div>
    </aside>
  );
}