import { Router } from "express";
import { downloadExport, emailExport } from "../controllers/exportController.js";
import { authRequired } from "../middleware/auth.js";

const router = Router();

router.use(authRequired);
router.get("/:projectId/:format", downloadExport);
router.post("/:projectId/email", emailExport);

export default router;
