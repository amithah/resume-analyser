import type { RequestHandler } from "express";
import rateLimit from "express-rate-limit";
import { z } from "zod";
import { AppError } from "../utils/AppError.js";
import {
  getOwnedResumeText,
  saveResumeAnalysisResult,
} from "../services/resume.service.js";
import { getAiProvider } from "../services/ai/ai.service.js";

export const analyzeSchema = z.object({
  resumeId: z.string().trim().min(1).max(100),
});

export const aiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    error: {
      code: "RATE_LIMITED",
      message: "Too many AI analysis requests. Try again later.",
    },
  },
});

export const analyze: RequestHandler = async (request, response, next) => {
  try {
    if (!request.auth?.sub) {
      throw new AppError(401, "Authentication required", "AUTH_REQUIRED");
    }
    const body = analyzeSchema.parse(request.body);
    const resume = await getOwnedResumeText(request.auth.sub, body.resumeId);
    if (!resume.jobDescription?.trim()) {
      throw new AppError(
        400,
        "Add a job description before running AI analysis",
        "JOB_DESCRIPTION_REQUIRED",
      );
    }

    const result = await getAiProvider().analyzeResume({
      resumeText: resume.extractedResumeText,
      jobDescription: resume.jobDescription,
    });
    const resultRecord = result as unknown as Record<string, unknown>;
    await saveResumeAnalysisResult(
      request.auth.sub,
      body.resumeId,
      resultRecord,
    );
    response.json({ analysisResult: result });
  } catch (error) {
    next(error);
  }
};
