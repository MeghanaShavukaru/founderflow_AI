import { Router } from "express";
import { createBoardroom, listBoardroom } from "../controllers/boardroomController.js";
import { authRequired } from "../middleware/auth.js";

const router = Router();

router.use(authRequired);
router.get("/:projectId", listBoardroom);
router.post("/:projectId", createBoardroom);

export default router;
