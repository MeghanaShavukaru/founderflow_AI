import { Router } from "express";
import { searchMemory } from "../controllers/memoryController.js";
import { authRequired } from "../middleware/auth.js";

const router = Router();

router.use(authRequired);
router.get("/search", searchMemory);

export default router;
