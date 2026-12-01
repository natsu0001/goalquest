import type { Request, Response, NextFunction } from "express";

import {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} from "../services/task.service";

import type {
  CreateTaskInput,
  UpdateTaskInput,
  TaskFilters,
} from "../types/task";

export async function getTasks(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const filters: TaskFilters = {
      search:
        typeof req.query.search === "string"
          ? req.query.search
          : undefined,

      status:
        typeof req.query.status === "string"
          ? (req.query.status as TaskFilters["status"])
          : undefined,

      sort:
        typeof req.query.sort === "string"
          ? (req.query.sort as TaskFilters["sort"])
          : undefined,

      order:
        typeof req.query.order === "string"
          ? (req.query.order as TaskFilters["order"])
          : undefined,
    };

    const tasks = await getAllTasks(filters);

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
): Promise<void> {
  try {
    const task = await getTaskById(String(req.params.id));

    res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    next(error);
  }
}

export async function postTask(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const task = await createTask(req.body as CreateTaskInput);

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: task,
    });
  } catch (error) {
    next(error);
  }
}

export async function patchTask(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const task = await updateTask(
      String(req.params.id),
      req.body as UpdateTaskInput
    );

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      data: task,
    });
  } catch (error) {
    next(error);
  }
}

export async function removeTask(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const task = await deleteTask(String(req.params.id));

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
      data: task,
    });
  } catch (error) {
    next(error);
  }
}