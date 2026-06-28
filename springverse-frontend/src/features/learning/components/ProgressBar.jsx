export default function ProgressBar({ percent = 0 }) {
  return (
    <div className="progress-container">

      <div className="progress-header">
        <span>Progress</span>
        <span>{percent}%</span>
      </div>

      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${percent}%` }}
        />
      </div>

    </div>
  );
}