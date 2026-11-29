import { randomUUID } from "node:crypto";
import type {
  Task,
  TaskStatus,
  TaskPriority,
  CreateTaskInput,
  UpdateTaskInput,
} from "../types/task";
import { ApiError } from "../utils/api-error";

let tasks: Task[] = [
  {
    id: randomUUID(),
    user_id: "demo-user",
    title: "Learn React fundamentals",
    description: "Understand components, props and hooks.",
    status: "in_progress",
    priority: "high",
    due_date: "2026-11-28",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: randomUUID(),
    user_id: "demo-user",
    title: "Build Express REST API",
    description: "Implement task CRUD endpoints.",
    status: "pending",
    priority: "high",
    due_date: "2026-11-28",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

const validStatuses: TaskStatus[] = [
  "pending",
  "in_progress",
  "completed",
];

const validPriorities: TaskPriority[] = [
  "low",
  "medium",
  "high",
];

export function getAllTasks(filters: {
  search?: string;
  status?: string;
  sort?: string;
  order?: string;
}) {
  let result = [...tasks];

  if (filters.search) {
    const search = filters.search.toLowerCase();

    result = result.filter(
      (task) =>
        task.title.toLowerCase().includes(search) ||
        task.description.toLowerCase().includes(search)
    );
  }

  if (filters.status) {
    result = result.filter(
      (task) => task.status === filters.status
    );
  }

  if (
    filters.sort === "created_at" ||
    filters.sort === "updated_at" ||
    filters.sort === "due_date"
  ) {
    const sortKey = filters.sort;
    const direction = filters.order === "asc" ? 1 : -1;

    result.sort((a, b) => {
      const first = a[sortKey] ?? "";
      const second = b[sortKey] ?? "";

      return first.localeCompare(second) * direction;
    });
  }

  return result;
}

export function getTaskById(id: string) {
  const task = tasks.find((item) => item.id === id);

  if (!task) {
    throw new ApiError(404, "Task not found");
  }

  return task;
}

export function createTask(input: CreateTaskInput) {
  if (typeof input.title !== "string" || !input.title.trim()) {
    throw new ApiError(400, "Task title is required");
  }

  if (input.title.trim().length > 100) {
    throw new ApiError(400, "Task title cannot exceed 100 characters");
  }

  if (
    input.priority !== undefined &&
    !validPriorities.includes(input.priority)
  ) {
    throw new ApiError(400, "Invalid task priority");
  }

  const now = new Date().toISOString();

  const task: Task = {
    id: randomUUID(),
    user_id: "demo-user",
    title: input.title.trim(),
    description: input.description?.trim() ?? "",
    status: "pending",
    priority: input.priority ?? "medium",
    due_date: input.due_date ?? null,
    created_at: now,
    updated_at: now,
  };

  tasks.unshift(task);

  return task;
}

export function updateTask(id: string, input: UpdateTaskInput) {
  const task = getTaskById(id);

  if (input.title !== undefined) {
    if (typeof input.title !== "string" || !input.title.trim()) {
      throw new ApiError(400, "Task title cannot be empty");
    }

    if (input.title.trim().length > 100) {
      throw new ApiError(400, "Task title cannot exceed 100 characters");
    }
  }

  if (
    input.status !== undefined &&
    !validStatuses.includes(input.status)
  ) {
    throw new ApiError(400, "Invalid task status");
  }

  if (
    input.priority !== undefined &&
    !validPriorities.includes(input.priority)
  ) {
    throw new ApiError(400, "Invalid task priority");
  }

  if (input.description !== undefined && typeof input.description !== "string") {
    throw new ApiError(400, "Description must be text");
  }

  Object.assign(task, input, {
    title: input.title?.trim() ?? task.title,
    description: input.description?.trim() ?? task.description,
    updated_at: new Date().toISOString(),
  });

  return task;
}

export function deleteTask(id: string) {
  const task = getTaskById(id);

  tasks = tasks.filter((item) => item.id !== id);

  return task;
}