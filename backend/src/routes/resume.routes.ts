import { Router } from "express";
import { requireAuth } from "../middleware/auth.middleware.js";
import {
  handleUploadErrors,
  uploadResume,
} from "../middleware/upload.middleware.js";
import {
  deleteResume,
  getResume,
  listResumes,
  uploadResume as uploadResumeController,
} from "../controllers/resume.controller.js";

const resumeRouter = Router();

resumeRouter.use(requireAuth);
resumeRouter.post(
  "/upload",
  uploadResume,
  handleUploadErrors,
  uploadResumeController,
);
resumeRouter.get("/", listResumes);
resumeRouter.get("/:id", getResume);
resumeRouter.delete("/:id", deleteResume);

export default resumeRouter;
