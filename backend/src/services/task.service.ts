
import type { SupabaseClient } from "@supabase/supabase-js";
import { ApiError } from "../utils/api-error";
import type {
  Task,
  TaskStatus,
  TaskPriority,
  CreateTaskInput,
  UpdateTaskInput,
} from "../types/task";

export interface TaskFilters {
  search?: string;
  status?: TaskStatus;
  sort?: "created_at" | "updated_at" | "due_date";
  order?: "asc" | "desc";
}

function handleDatabaseError(error: { message: string }): never {
  throw new ApiError(400, error.message);
}

export async function getAllTasks(
  client: SupabaseClient,
  userId: string,
  filters: TaskFilters = {}
): Promise<Task[]> {
  const {
    search,
    status,
    sort = "created_at",
    order = "desc",
  } = filters;

  let query = client
    .from("tasks")
    .select("*")
    .eq("user_id", userId);

  if (search) query = query.ilike("title", `%${search}%`);
  if (status) query = query.eq("status", status);

  const { data, error } = await query.order(sort, {
    ascending: order === "asc",
    nullsFirst: false,
  });

  if (error) handleDatabaseError(error);

  return data as Task[];
}

export async function getTaskById(
  client: SupabaseClient,
  userId: string,
  id: string
): Promise<Task> {
  const { data, error } = await client
    .from("tasks")
    .select("*")
    .eq("id", id)
    .eq("user_id", userId)
    .maybeSingle();

  if (error) handleDatabaseError(error);
  if (!data) throw new ApiError(404, "Task not found");

  return data as Task;
}

export async function createTask(
  client: SupabaseClient,
  userId: string,
  input: CreateTaskInput
): Promise<Task> {
  const title = input.title?.trim();

  if (!title || title.length > 100) {
    throw new ApiError(400, "Title must contain 1–100 characters");
  }

  if (
    input.priority !== undefined &&
    !["low", "medium", "high"].includes(input.priority)
  ) {
    throw new ApiError(400, "Invalid priority");
  }

  const { data, error } = await client
    .from("tasks")
    .insert({
      user_id: userId,
      title,
      description: input.description ?? "",
      priority: input.priority ?? "medium",
      due_date: input.due_date ?? null,
    })
    .select("*")
    .single();

  if (error) handleDatabaseError(error);

  return data as Task;
}

export async function updateTask(
  client: SupabaseClient,
  userId: string,
  id: string,
  input: UpdateTaskInput
): Promise<Task> {
  if (input.title !== undefined) {
    const title = input.title.trim();
    if (!title || title.length > 100) {
      throw new ApiError(400, "Title must contain 1–100 characters");
    }
    input = { ...input, title };
  }

  if (
    input.status !== undefined &&
    !["pending", "in_progress", "completed"].includes(input.status)
  ) {
    throw new ApiError(400, "Invalid task status");
  }

  if (
    input.priority !== undefined &&
    !["low", "medium", "high"].includes(input.priority)
  ) {
    throw new ApiError(400, "Invalid priority");
  }

  const { data, error } = await client
    .from("tasks")
    .update({
      ...input,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .eq("user_id", userId)
    .select("*")
    .maybeSingle();

  if (error) handleDatabaseError(error);
  if (!data) throw new ApiError(404, "Task not found");

  return data as Task;
}

export async function deleteTask(
  client: SupabaseClient,
  userId: string,
  id: string
): Promise<Task> {
  const { data, error } = await client
    .from("tasks")
    .delete()
    .eq("id", id)
    .eq("user_id", userId)
    .select("*")
    .maybeSingle();

  if (error) handleDatabaseError(error);
  if (!data) throw new ApiError(404, "Task not found");

  return data as Task;
}
