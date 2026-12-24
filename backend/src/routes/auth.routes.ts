import { Router } from "express";
import {
  login,
  loginSchema,
  me,
  register,
  registerSchema,
} from "../controllers/auth.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import { validateBody } from "../middleware/validate.middleware.js";
import { createRateLimit } from "../middleware/rateLimit.middleware.js";

const authRouter = Router();
const authLimiter = createRateLimit({
  prefix: "resume-analyzer:auth",
  limit: 20,
  window: "15 m",
  key: (request) => request.ip || "unknown",
  message: "Too many authentication attempts. Try again later.",
});

authRouter.post("/register", authLimiter, validateBody(registerSchema), register);
authRouter.post("/login", authLimiter, validateBody(loginSchema), login);
authRouter.get("/me", requireAuth, me);

export default authRouter;
