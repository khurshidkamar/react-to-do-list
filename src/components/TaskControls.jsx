import { ArrowDownWideNarrow } from "lucide-react";

const TaskControls = ({
  showOnlyIncomplete,
  setShowOnlyIncomplete,
  sortTasks,
}) => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "flex-end",
        alignItems: "center",
        marginBottom: "20px",
        gap: "10px",
      }}
    >
      <label style={{ display: "flex", alignItems: "center" }}>
        <input
          type="checkbox"
          checked={showOnlyIncomplete}
          onChange={() => setShowOnlyIncomplete(!showOnlyIncomplete)}
          style={{ marginRight: "5px" }}
        />
        Show only incomplete
      </label>
      <button
        style={{ background: "none", border: "none", cursor: "pointer" }}
        onClick={sortTasks}
      >
        <ArrowDownWideNarrow />
      </button>
    </div>
  );
};

export default TaskControls;
