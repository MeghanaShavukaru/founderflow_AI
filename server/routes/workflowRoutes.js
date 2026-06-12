import { Router } from "express";
import {
  approveAgent,
  editAgentOutput,
  getWorkflow,
  runAgent,
  runAutoWorkflow
} from "../controllers/workflowController.js";
import { authRequired } from "../middleware/auth.js";

const router = Router();

router.use(authRequired);
router.get("/", getWorkflow);
router.post("/:projectId/auto", runAutoWorkflow);
router.post("/:projectId/run/:agentId", runAgent);
router.post("/:projectId/approve/:agentId", approveAgent);
router.patch("/:projectId/edit/:agentId", editAgentOutput);

export default router;
