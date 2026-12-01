
import { Request, Response, NextFunction } from "express";
import {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} from "../services/task.service";
import type { TaskFilters } from "../services/task.service";
import type {
  TaskStatus,
  CreateTaskInput,
  UpdateTaskInput,
} from "../types/task";
import { ApiError } from "../utils/api-error";

function getAuthContext(req: Request) {
  if (!req.userId || !req.supabase) {
    throw new ApiError(401, "Authentication required");
  }

  return {
    userId: req.userId,
    client: req.supabase,
  };
}

// Validate and extract task ID from route params
function getTaskId(req: Request): string {
  const id = req.params.id;

  if (typeof id !== "string") {
    throw new ApiError(400, "Invalid task ID");
  }

  return id;
}

export async function getTasks(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { userId, client } = getAuthContext(req);

    const filters: TaskFilters = {
      search: typeof req.query.search === "string"
        ? req.query.search
        : undefined,
      status: typeof req.query.status === "string"
        ? req.query.status as TaskStatus
        : undefined,
      sort: typeof req.query.sort === "string"
        ? req.query.sort as TaskFilters["sort"]
        : undefined,
      order: typeof req.query.order === "string"
        ? req.query.order as TaskFilters["order"]
        : undefined,
    };

    const tasks = await getAllTasks(client, userId, filters);

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
}

export async function getTask(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { userId, client } = getAuthContext(req);
    const task = await getTaskById(
      client,
      userId,
      getTaskId(req)
    );

    res.status(200).json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
}

export async function postTask(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { userId, client } = getAuthContext(req);
    const task = await createTask(
      client,
      userId,
      req.body as CreateTaskInput
    );

    res.status(201).json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
}

export async function patchTask(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { userId, client } = getAuthContext(req);
    const task = await updateTask(
      client,
      userId,
      getTaskId(req),
      req.body as UpdateTaskInput
    );

    res.status(200).json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
}

export async function removeTask(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { userId, client } = getAuthContext(req);
    const task = await deleteTask(
      client,
      userId,
      getTaskId(req)
    );

    res.status(200).json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
}
