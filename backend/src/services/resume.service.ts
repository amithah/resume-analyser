import type { Types } from "mongoose";
import { ResumeAnalysis } from "../models/ResumeAnalysis.model.js";
import { AppError } from "../utils/AppError.js";
import { extractResumeText, type ResumeFile } from "./resume-extraction.service.js";

export async function createResumeAnalysis(
  userId: Types.ObjectId | string,
  file: ResumeFile,
  jobDescription: string,
) {
  const extractedResumeText = await extractResumeText(file);
  return ResumeAnalysis.create({
    userId,
    originalFileName: file.originalname,
    extractedResumeText,
    jobDescription: jobDescription.trim(),
  });
}

export async function listResumeAnalyses(userId: Types.ObjectId | string) {
  return ResumeAnalysis.find({ userId })
    .select("originalFileName jobDescription overallScore createdAt")
    .sort({ createdAt: -1 })
    .lean();
}

export async function getResumeAnalysis(
  userId: Types.ObjectId | string,
  analysisId: string,
) {
  const analysis = await ResumeAnalysis.findOne({
    _id: analysisId,
    userId,
  }).select("-extractedResumeText");
  if (!analysis) {
    throw new AppError(404, "Resume analysis not found", "ANALYSIS_NOT_FOUND");
  }
  return analysis;
}

export async function deleteResumeAnalysis(
  userId: Types.ObjectId | string,
  analysisId: string,
) {
  const analysis = await ResumeAnalysis.findOneAndDelete({
    _id: analysisId,
    userId,
  });
  if (!analysis) {
    throw new AppError(404, "Resume analysis not found", "ANALYSIS_NOT_FOUND");
  }
}

export async function getOwnedResumeText(
  userId: Types.ObjectId | string,
  analysisId: string,
) {
  const analysis = await ResumeAnalysis.findOne({
    _id: analysisId,
    userId,
  }).select("extractedResumeText jobDescription originalFileName");
  if (!analysis) {
    throw new AppError(404, "Resume analysis not found", "ANALYSIS_NOT_FOUND");
  }
  return analysis;
}

export async function saveResumeAnalysisResult(
  userId: Types.ObjectId | string,
  analysisId: string,
  analysisResult: Record<string, unknown>,
) {
  const overallScore =
    typeof analysisResult.overallScore === "number"
      ? analysisResult.overallScore
      : null;
  const analysis = await ResumeAnalysis.findOneAndUpdate(
    { _id: analysisId, userId },
    { analysisResult, overallScore },
    { new: true, runValidators: true },
  );
  if (!analysis) {
    throw new AppError(404, "Resume analysis not found", "ANALYSIS_NOT_FOUND");
  }
  return analysis;
}
