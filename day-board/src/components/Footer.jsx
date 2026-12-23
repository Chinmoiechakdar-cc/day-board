import { CheckCheck } from "lucide-react";

function Footer({ remainingCount, completedCount, onClearCompleted }) {
  return (
    <footer className="footer">
      <span>{remainingCount} {remainingCount === 1 ? "task" : "tasks"} left</span>
      <span className="completed-summary"><CheckCheck size={14} /> {completedCount} done</span>
      <button
        type="button"
        className="clear-button"
        onClick={onClearCompleted}
        disabled={completedCount === 0}
      >
        Clear done
      </button>
    </footer>
  );
}

export default Footer;
