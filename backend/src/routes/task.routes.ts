import { Router } from "express";
import { requireAuth } from "../middleware/auth.middleware";
import {
  getTasks,
  getTask,
  postTask,
  patchTask,
  removeTask,
} from "../controllers/task.controller";

const router = Router();

router.use(requireAuth);

router.get("/", getTasks);
router.get("/:id", getTask);
router.post("/", postTask);
router.patch("/:id", patchTask);
router.delete("/:id", removeTask);

export default router;