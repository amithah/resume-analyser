import { Router } from "express";
import { requireAuth } from "../middleware/auth.middleware.js";
import { validateBody } from "../middleware/validate.middleware.js";
import {
  aiLimiter,
  analyze,
  analyzeSchema,
} from "../controllers/ai.controller.js";

const aiRouter = Router();

aiRouter.use(requireAuth);
aiRouter.post("/analyze", aiLimiter, validateBody(analyzeSchema), analyze);

export default aiRouter;
