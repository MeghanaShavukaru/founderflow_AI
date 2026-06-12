import { Router } from "express";
import {
  createProjectController,
  getProjectController,
  listProjectsController
} from "../controllers/projectController.js";
import { authRequired } from "../middleware/auth.js";

const router = Router();

router.use(authRequired);
router.get("/", listProjectsController);
router.post("/", createProjectController);
router.get("/:projectId", getProjectController);

export default router;
