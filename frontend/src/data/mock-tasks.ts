import type { Task } from "@/types/task";

export const mockTasks: Task[] = [
  {
    id: "1",
    title: "Complete React fundamentals",
    description: "Understand components, props, state and hooks.",
    status: "in_progress",
    priority: "high",
    dueDate: "2026-11-27",
    createdAt: "2026-11-26",
  },
  {
    id: "2",
    title: "Design TaskFlow dashboard",
    description: "Build the dashboard layout and reusable UI components.",
    status: "pending",
    priority: "high",
    dueDate: "2026-11-28",
    createdAt: "2026-11-26",
  },
  {
    id: "3",
    title: "Learn Express middleware",
    description: "Understand request handling and middleware execution.",
    status: "pending",
    priority: "medium",
    dueDate: "2026-11-29",
    createdAt: "2026-11-26",
  },
  {
    id: "4",
    title: "Initialize Git repository",
    description: "Commit and synchronize the initial project setup.",
    status: "completed",
    priority: "low",
    dueDate: "2026-11-26",
    createdAt: "2026-11-26",
  },
  {
    id: "5",
    title: "Explore PostgreSQL basics",
    description: "Learn tables, relationships and SQL queries.",
    status: "pending",
    priority: "medium",
    dueDate: "2026-11-30",
    createdAt: "2026-11-26",
  },
];