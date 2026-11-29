import { Router } from "express";
import taskRouter from "./task.routes";

const router = Router();

router.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "TaskFlow API is running",
    timestamp: new Date().toISOString(),
  });
});

router.use("/tasks", taskRouter);

export default router;