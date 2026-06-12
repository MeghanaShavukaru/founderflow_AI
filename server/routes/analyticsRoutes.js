import { Router } from "express";
import { getAnalytics } from "../controllers/analyticsController.js";
import { authRequired } from "../middleware/auth.js";

const router = Router();

router.use(authRequired);
router.get("/", getAnalytics);

export default router;
