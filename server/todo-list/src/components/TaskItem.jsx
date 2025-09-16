import "./TaskItem.css";

function TaskItem({ task, onUpdate, onDelete }) {
  return (
    <li className={`task-item ${task.completed ? "completed" : ""}`}>
      <span onClick={() => onUpdate(task.id)}>{task.text}</span>
      <button className="delete-btn" onClick={() => onDelete(task.id)}>
        ❌
      </button>
    </li>
  );
}

export default TaskItem;
