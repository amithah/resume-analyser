import type { RequestHandler } from "express";
import { z } from "zod";
import { AppError } from "../utils/AppError.js";
import {
  createResumeAnalysis,
  deleteResumeAnalysis,
  getResumeAnalysis,
  listResumeAnalyses,
} from "../services/resume.service.js";

const jobDescriptionSchema = z.object({
  jobDescription: z.string().trim().max(30_000).optional().default(""),
});

export const validateJobDescription = jobDescriptionSchema;

export const uploadResume: RequestHandler = async (request, response, next) => {
  try {
    if (!request.auth?.sub) {
      throw new AppError(401, "Authentication required", "AUTH_REQUIRED");
    }
    if (!request.file) {
      throw new AppError(400, "A resume file is required", "RESUME_REQUIRED");
    }
    const body = jobDescriptionSchema.parse(request.body);
    const analysis = await createResumeAnalysis(
      request.auth.sub,
      request.file,
      body.jobDescription,
    );
    response.status(201).json({
      analysis: {
        id: analysis._id.toString(),
        originalFileName: analysis.originalFileName,
        overallScore: analysis.overallScore,
        createdAt: analysis.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const listResumes: RequestHandler = async (request, response, next) => {
  try {
    if (!request.auth?.sub) {
      throw new AppError(401, "Authentication required", "AUTH_REQUIRED");
    }
    const analyses = await listResumeAnalyses(request.auth.sub);
    response.json({
      analyses: analyses.map((analysis) => ({
        id: analysis._id.toString(),
        originalFileName: analysis.originalFileName,
        overallScore: analysis.overallScore,
        createdAt: analysis.createdAt,
      })),
    });
  } catch (error) {
    next(error);
  }
};

export const getResume: RequestHandler = async (request, response, next) => {
  try {
    if (!request.auth?.sub) {
      throw new AppError(401, "Authentication required", "AUTH_REQUIRED");
    }
    const id = request.params.id;
    if (typeof id !== "string") {
      throw new AppError(400, "Invalid analysis identifier", "INVALID_ANALYSIS_ID");
    }
    const analysis = await getResumeAnalysis(request.auth.sub, id);
    response.json({
      analysis: {
        id: analysis._id.toString(),
        originalFileName: analysis.originalFileName,
        jobDescription: analysis.jobDescription,
        analysisResult: analysis.analysisResult,
        overallScore: analysis.overallScore,
        createdAt: analysis.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const deleteResume: RequestHandler = async (request, response, next) => {
  try {
    if (!request.auth?.sub) {
      throw new AppError(401, "Authentication required", "AUTH_REQUIRED");
    }
    const id = request.params.id;
    if (typeof id !== "string") {
      throw new AppError(400, "Invalid analysis identifier", "INVALID_ANALYSIS_ID");
    }
    await deleteResumeAnalysis(request.auth.sub, id);
    response.status(204).send();
  } catch (error) {
    next(error);
  }
};
