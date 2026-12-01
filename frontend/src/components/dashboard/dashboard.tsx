
"use client";

import { useMemo, useState } from "react";
import Sidebar from "@/components/layout/sidebar";
import Header from "@/components/layout/header";
import StatCard from "@/components/dashboard/stat-card";
import TaskList from "@/components/dashboard/task-list";
import CreateTaskModal from "@/components/tasks/create-task-modal";
import type { Task, TaskStatus, TaskPriority } from "@/types/task";

type TaskFilter = "all" | TaskStatus;

interface DashboardProps {
  tasks: Task[];
  onCreateTask: (input: {
    title: string;
    description: string;
    priority: TaskPriority;
    due_date: string | null;
  }) => Promise<void>;
  onToggleTask: (id: string) => Promise<void>;
}

const filters: { label: string; value: TaskFilter }[] = [
  { label: "All tasks", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "In progress", value: "in_progress" },
  { label: "Completed", value: "completed" },
];

export default function Dashboard({
  tasks,
  onCreateTask,
  onToggleTask,
}: DashboardProps) {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState<TaskFilter>("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [actionError, setActionError] = useState("");

  const stats = {
    total: tasks.length,
    pending: tasks.filter((task) => task.status === "pending").length,
    inProgress: tasks.filter((task) => task.status === "in_progress").length,
    completed: tasks.filter((task) => task.status === "completed").length,
  };

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesFilter =
        activeFilter === "all" || task.status === activeFilter;

      const searchText = search.toLowerCase();

      const matchesSearch =
        task.title.toLowerCase().includes(searchText) ||
        task.description.toLowerCase().includes(searchText);

      return matchesFilter && matchesSearch;
    });
  }, [tasks, activeFilter, search]);

  async function handleCreateTask(input: {
    title: string;
    description: string;
    priority: TaskPriority;
    due_date: string | null;
  }) {
    setActionError("");

    try {
      await onCreateTask(input);
    } catch (error) {
      setActionError(
        error instanceof Error ? error.message : "Unable to create task"
      );
      throw error;
    }
  }

  async function handleToggleTask(id: string) {
    setActionError("");

    try {
      await onToggleTask(id);
    } catch (error) {
      setActionError(
        error instanceof Error ? error.message : "Unable to update task"
      );
    }
  }

  return (
    <div className="app-shell">
      <Sidebar />

      <main className="main-area">
        <Header
          onCreateTask={() => setIsModalOpen(true)}
          search={search}
          onSearchChange={setSearch}
        />

        <div className="dashboard-content">
          <section className="welcome-section">
            <div>
              <span className="eyebrow">
                {new Date().toLocaleDateString("en-IN", {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                }).toUpperCase()}
              </span>

              <h1>Make today <span>count.</span></h1>
              <p>A little progress each day adds up to big results.</p>
            </div>

            <div className="date-mark">
              <span>YOUR WORKSPACE</span>
              <strong>01 / 07</strong>
              <span>WEEK ONE</span>
            </div>
          </section>

          <section className="stats-grid">
            <StatCard
              label="Total tasks"
              value={stats.total}
              detail="Across your workspace"
              icon="▤"
            />
            <StatCard
              label="In progress"
              value={stats.inProgress}
              detail="Currently being worked on"
              icon="◷"
            />
            <StatCard
              label="Pending"
              value={stats.pending}
              detail="Waiting to be started"
              icon="○"
            />
            <StatCard
              label="Completed"
              value={stats.completed}
              detail="Great work so far"
              icon="✓"
            />
          </section>

          <section className="tasks-section">
            <div className="section-heading">
              <div>
                <span className="eyebrow">YOUR WORKLOAD</span>
                <h2>
                  Tasks <span className="task-count">{filteredTasks.length}</span>
                </h2>
              </div>

              <button
                className="text-button"
                onClick={() => setIsModalOpen(true)}
                type="button"
              >
                + Add task
              </button>
            </div>

            <div className="task-toolbar">
              <div className="filter-tabs">
                {filters.map((filter) => (
                  <button
                    key={filter.value}
                    type="button"
                    onClick={() => setActiveFilter(filter.value)}
                    className={`filter-tab ${
                      activeFilter === filter.value ? "selected" : ""
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>

              <span className="results-label">
                {filteredTasks.length} RESULTS
              </span>
            </div>

            {actionError && (
              <p className="text-red-500" role="alert">
                {actionError}
              </p>
            )}

            <TaskList
              tasks={filteredTasks}
              onToggle={handleToggleTask}
            />
          </section>

          <footer className="dashboard-footer">
            <span>TASKFLOW / PERSONAL WORKSPACE</span>
            <span>MAKE SPACE FOR WHAT MATTERS.</span>
          </footer>
        </div>
      </main>

      {isModalOpen && (
        <CreateTaskModal
          onClose={() => setIsModalOpen(false)}
          onCreate={handleCreateTask}
        />
      )}
    </div>
  );
}
