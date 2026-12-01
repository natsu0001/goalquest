
import { apiRequest } from "./api-client";
import type { Task, TaskStatus, TaskPriority } from "@/types/task";

interface TaskResponse {
  success: boolean;
  data: Task;
}

interface TasksResponse {
  success: boolean;
  count: number;
  data: Task[];
}

export interface NewTask {
  title: string;
  description?: string;
  priority?: TaskPriority;
  due_date?: string | null;
}

export async function fetchTasks(): Promise<Task[]> {
  const result = await apiRequest<TasksResponse>("/tasks");
  return result.data;
}

export async function addTask(input: NewTask): Promise<Task> {
  const result = await apiRequest<TaskResponse>("/tasks", {
    method: "POST",
    body: JSON.stringify(input),
  });

  return result.data;
}

export async function editTask(
  id: string,
  input: Partial<{
    title: string;
    description: string;
    status: TaskStatus;
    priority: TaskPriority;
    due_date: string | null;
  }>
): Promise<Task> {
  const result = await apiRequest<TaskResponse>(`/tasks/${id}`, {
    method: "PATCH",
    body: JSON.stringify(input),
  });

  return result.data;
}

export async function removeTask(id: string): Promise<Task> {
  const result = await apiRequest<TaskResponse>(`/tasks/${id}`, {
    method: "DELETE",
  });

  return result.data;
}
