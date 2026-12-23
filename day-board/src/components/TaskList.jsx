import TaskItem from "./TaskItem";
import { ListTodo } from "lucide-react";

function TaskList({ tasks, onToggleTask, onDeleteTask, filter }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <ListTodo size={25} />
        <p>{filter === "All" ? "Your board is clear." : `No ${filter.toLowerCase()} tasks.`}</p>
        <span>Add a task or choose another filter.</span>
      </div>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggleTask}
          onDelete={onDeleteTask}
        />
      ))}
    </ul>
  );
}

export default TaskList;
