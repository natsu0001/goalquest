import type  { Task } from "@/types/task";

interface TaskCardProps {
  task: Task;
  onToggle: (id: string) => void;
}

export default function TaskCard({ task, onToggle }: TaskCardProps) {
  return (
    <article className={`task-card ${task.status === "completed" ? "is-completed" : ""}`}>
      <button
        className={`task-checkbox ${task.status === "completed" ? "checked" : ""}`}
        onClick={() => onToggle(task.id)}
        type="button"
        aria-label={`Toggle ${task.title}`}
      >
        {task.status === "completed" ? "✓" : ""}
      </button>

      <div className="task-content">
        <h3>{task.title}</h3>
        <p>{task.description}</p>

        <div className="task-meta">
          <span className={`priority priority-${task.priority}`}>
            {task.priority} priority
          </span>

          <span className={`status status-${task.status}`}>
            {task.status.replace("_", " ")}
          </span>
        </div>
      </div>

      <div className="task-date">
        <span>DUE DATE</span>
        <strong>
        {task.dueDate
  ? new Date(`${task.dueDate}T00:00:00`).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
    })
  : "No due date"}
        </strong>
      </div>
    </article>
  );
}