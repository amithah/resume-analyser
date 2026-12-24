import mongoose, { InferSchemaType, Model } from "mongoose";

const resumeAnalysisSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    originalFileName: {
      type: String,
      required: true,
      maxlength: 255,
    },
    extractedResumeText: {
      type: String,
      required: true,
      select: false,
    },
    jobDescription: {
      type: String,
      default: "",
      maxlength: 30_000,
    },
    analysisResult: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
    overallScore: {
      type: Number,
      min: 0,
      max: 100,
      default: null,
    },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

resumeAnalysisSchema.index({ userId: 1, createdAt: -1 });

export type ResumeAnalysisDocument = InferSchemaType<typeof resumeAnalysisSchema> & {
  _id: mongoose.Types.ObjectId;
};
export type ResumeAnalysisModel = Model<ResumeAnalysisDocument>;

export const ResumeAnalysis =
  (mongoose.models.ResumeAnalysis as ResumeAnalysisModel | undefined) ??
  mongoose.model<ResumeAnalysisDocument, ResumeAnalysisModel>(
    "ResumeAnalysis",
    resumeAnalysisSchema,
  );
