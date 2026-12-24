import { z } from "zod";

const scoreSchema = z.preprocess((value) => {
  if (typeof value === "string" && value.trim()) {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : value;
  }
  return value;
}, z.number().finite().transform((value) =>
  Math.min(100, Math.max(0, Math.round(value))),
));

const textArraySchema = z
  .union([z.array(z.unknown()), z.null(), z.undefined()])
  .transform((values) =>
    Array.isArray(values)
      ? values
          .filter((value): value is string =>
            typeof value === "string" && value.trim().length > 0,
          )
          .map((value) => value.trim())
          .slice(0, 50)
      : [],
  );

export const aiAnalysisSchema = z.object({
  overallScore: scoreSchema,
  skillsMatch: scoreSchema,
  experienceMatch: scoreSchema,
  educationMatch: scoreSchema,
  matchedSkills: textArraySchema,
  missingSkills: textArraySchema,
  matchedKeywords: textArraySchema,
  missingKeywords: textArraySchema,
  strengths: textArraySchema,
  weaknesses: textArraySchema,
  recommendations: textArraySchema,
  improvedProfessionalSummary: z.string().trim().min(1).max(1500),
  evidence: z
    .object({
      matches: textArraySchema.optional().default([]),
      missingInformation: textArraySchema.optional().default([]),
    })
    .optional()
    .default({ matches: [], missingInformation: [] }),
});

export type AiAnalysisResult = z.infer<typeof aiAnalysisSchema>;

export interface AiProvider {
  analyzeResume(input: {
    resumeText: string;
    jobDescription: string;
  }): Promise<AiAnalysisResult>;
}
