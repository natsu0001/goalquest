
import type { Task } from "@/types/task";
import TaskCard from "../tasks/task-card";

interface TaskListProps {
  tasks: Task[];
  onToggle: (id: string) => void;
}

export default function TaskList({ tasks, onToggle }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <span>◇</span>
        <h3>No tasks found</h3>
        <p>Try changing your search or filter.</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} onToggle={onToggle} />
      ))}
    </div>
  );
}
