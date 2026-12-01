import { supabase } from "../config/supabase";
import { ApiError } from "../utils/api-error";

import type {
  Task,
  CreateTaskInput,
  UpdateTaskInput,
  TaskFilters,
} from "../types/task";

function handleDatabaseError(error: {
  message: string;
  code?: string;
}): never {
  if (error.code === "23514" || error.code === "23502") {
    throw new ApiError(400, error.message);
  }

  throw new ApiError(500, error.message);
}

export async function getAllTasks(
  filters: TaskFilters = {}
): Promise<Task[]> {
  const {
    search,
    status,
    sort = "created_at",
    order = "desc",
  } = filters;

  let query = supabase
    .from("tasks")
    .select("*")
    .is("user_id", null);

  if (search) {
    query = query.ilike("title", `%${search}%`);
  }

  if (status) {
    query = query.eq("status", status);
  }

  query = query.order(sort, {
    ascending: order === "asc",
    nullsFirst: false,
  });

  const { data, error } = await query;

  if (error) handleDatabaseError(error);

  return data as Task[];
}

export async function getTaskById(id: string): Promise<Task> {
  const { data, error } = await supabase
    .from("tasks")
    .select("*")
    .eq("id", id)
    .is("user_id", null)
    .maybeSingle();

  if (error) handleDatabaseError(error);

  if (!data) {
    throw new ApiError(404, "Task not found");
  }

  return data as Task;
}

export async function createTask(
  input: CreateTaskInput
): Promise<Task> {
  const title = input.title?.trim();

  if (!title || title.length > 100) {
    throw new ApiError(400, "Title must contain 1-100 characters");
  }

  const { data, error } = await supabase
    .from("tasks")
    .insert({
      user_id: null,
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
  id: string,
  input: UpdateTaskInput
): Promise<Task> {
  if (input.title !== undefined) {
    const title = input.title.trim();

    if (!title || title.length > 100) {
      throw new ApiError(400, "Title must contain 1-100 characters");
    }

    input = { ...input, title };
  }

  const { data, error } = await supabase
    .from("tasks")
    .update({
      ...input,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .is("user_id", null)
    .select("*")
    .maybeSingle();

  if (error) handleDatabaseError(error);

  if (!data) {
    throw new ApiError(404, "Task not found");
  }

  return data as Task;
}

export async function deleteTask(id: string): Promise<Task> {
  const { data, error } = await supabase
    .from("tasks")
    .delete()
    .eq("id", id)
    .is("user_id", null)
    .select("*")
    .maybeSingle();

  if (error) handleDatabaseError(error);

  if (!data) {
    throw new ApiError(404, "Task not found");
  }

  return data as Task;
}