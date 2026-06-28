import {
  VscFiles,
  VscSearch,
  VscSourceControl,
  VscDebugAlt,
  VscExtensions,
  VscAccount,
  VscGear,
} from "react-icons/vsc";

export default function ActivityBar() {
  return (
    <div className="activity-bar">
      <div className="activity-top">
        <button className="activity-icon active">
          <VscFiles />
        </button>
        <button className="activity-icon">
          <VscSearch />
        </button>
        <button className="activity-icon">
          <VscSourceControl />
        </button>
        <button className="activity-icon">
          <VscDebugAlt />
        </button>
        <button className="activity-icon">
          <VscExtensions />
        </button>
      </div>

      <div className="activity-bottom">
        <button className="activity-icon">
          <VscAccount />
        </button>
        <button className="activity-icon">
          <VscGear />
        </button>
      </div>
    </div>
  );
}