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
} from "../types/task";

export function getTasks(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const tasks = getAllTasks({
      search: typeof req.query.search === "string"
        ? req.query.search
        : undefined,

      status: typeof req.query.status === "string"
        ? req.query.status
        : undefined,

      sort: typeof req.query.sort === "string"
        ? req.query.sort
        : undefined,

      order: typeof req.query.order === "string"
        ? req.query.order
        : undefined,
    });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
}

export function getTask(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const task = getTaskById(String(req.params.id));

    res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    next(error);
  }
}

export function postTask(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const task = createTask(req.body as CreateTaskInput);

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: task,
    });
  } catch (error) {
    next(error);
  }
}

export function patchTask(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const task = updateTask(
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

export function removeTask(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const task = deleteTask(String(req.params.id));

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
      data: task,
    });
  } catch (error) {
    next(error);
  }
}