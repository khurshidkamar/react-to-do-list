import { Check } from "lucide-react";
import { useState } from "react";
import { useTaskAction } from "../contexts/TaskContext";

const EditTaskForm = ({ task, setEditingTaskId }) => {
  const { updateTask } = useTaskAction();
  const [editText, setEditText] = useState(task.text);
  const [editPriority, setEditPriority] = useState(task.priority);
  const saveEdits = () => {
    if (editText.trim()) {
      updateTask(task.id, editText, editPriority);
      setEditingTaskId(null);
    }
  };
  return (
    <>
      <input
        type="text"
        value={editText}
        onChange={(e) => setEditText(e.target.value)}
        style={{
          flexGrow: 1,
          padding: "5px",
          border: "1px solid #ccc",
          borderRadius: "5px",
        }}
      />
      <input
        type="number"
        value={editPriority}
        onChange={(e) => setEditPriority(parseInt(e.target.value))}
        min="1"
        style={{
          flexGrow: 1,
          padding: "5px",
          border: "1px solid #ccc",
          borderRadius: "5px",
          width: "50px",
        }}
      />
      <button
        onClick={saveEdits}
        style={{
          borderRadius: "50%",
          backgroundColor: "#28a745",
          color: "white",
          padding: "10px",
          border: "none",
          cursor: "pointer",
        }}
      >
        <Check size={16} />
      </button>
    </>
  );
};
export default EditTaskForm;
