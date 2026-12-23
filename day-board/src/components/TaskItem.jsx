import { Check, Trash2 } from "lucide-react";

function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={`task-row ${task.completed ? "is-complete" : ""}`}>
      <button
        type="button"
        className="check-button"
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? "Mark as active" : "Mark as done"}
        aria-pressed={task.completed}
      >
        {task.completed && <Check size={13} strokeWidth={3} />}
      </button>
      <span className="task-title">{task.title}</span>
      <span className="task-status">{task.completed ? "Done" : "Today"}</span>
      <button
        type="button"
        className="delete-button"
        onClick={() => onDelete(task.id)}
        aria-label={`Delete ${task.title}`}
      >
        <Trash2 size={15} />
      </button>
    </li>
  );
}

export default TaskItem;
