import { useState } from "react";
import { Plus } from "lucide-react";

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle) return;
    onAddTask(cleanTitle);
    setTitle("");
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="new-task">New task</label>
      <input
        id="new-task"
        type="text"
        placeholder="What's one thing you need to do?"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        maxLength={100}
      />
      <button className="add-button" type="submit" aria-label="Add task">
        <Plus size={17} />
        <span>Add</span>
      </button>
    </form>
  );
}

export default TaskForm;
