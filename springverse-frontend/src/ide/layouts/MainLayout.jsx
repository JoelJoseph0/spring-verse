import ActivityBar from "../components/ActivityBar";
import SidebarExplorer from "../components/SidebarExplorer";
import EditorPanel from "../components/EditorPanel";
import RightPanel from "../components/RightPanel";
import BottomPanel from "../components/BottomPanel";
import StatusBar from "../components/StatusBar";
import { IDEProvider } from "../context/IDEContext";
import "../style.css";

export default function MainLayout() {
  return (
    <IDEProvider>
      <div className="vscode">
        <div className="workbench">
          <ActivityBar />
          <SidebarExplorer />
          <EditorPanel />
          <RightPanel />
          <BottomPanel />
        </div>

        <StatusBar />
      </div>
    </IDEProvider>
  );
}