import { z } from "zod";
import dotenv from "dotenv";

dotenv.config({ path: new URL("../../.env", import.meta.url) });

const envSchema = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(4000),
  CLIENT_ORIGIN: z.string().url().default("http://localhost:5173"),
  MONGODB_URI: z.string().min(1).default("mongodb://127.0.0.1:27017"),
  MONGODB_DATABASE: z.string().trim().min(1).max(63).regex(/^[A-Za-z0-9_-]+$/, "MONGODB_DATABASE may contain only letters, numbers, underscores, and hyphens").default("resume-analyzer"),
  JWT_SECRET: z.string().min(32, "JWT_SECRET must contain at least 32 characters"),
  OPENAI_API_KEY: z.string().optional(),
  OPENAI_MODEL: z.string().default("gpt-4o-mini"),
  UPSTASH_REDIS_REST_URL: z.string().url().optional(),
  UPSTASH_REDIS_REST_TOKEN: z.string().min(1).optional(),
}).superRefine((values, context) => {
  const hasUrl = Boolean(values.UPSTASH_REDIS_REST_URL);
  const hasToken = Boolean(values.UPSTASH_REDIS_REST_TOKEN);
  if (hasUrl !== hasToken) {
    context.addIssue({
      code: "custom",
      message: "Set both UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN",
      path: ["UPSTASH_REDIS_REST_URL"],
    });
  }
  if (
    (process.env.NODE_ENV === "production" || process.env.VERCEL === "1") &&
    !hasUrl
  ) {
    context.addIssue({
      code: "custom",
      message: "Shared Upstash Redis credentials are required in production",
      path: ["UPSTASH_REDIS_REST_URL"],
    });
  }
  if (process.env.VERCEL === "1") {
    for (const key of ["MONGODB_URI", "CLIENT_ORIGIN", "OPENAI_API_KEY"] as const) {
      if (!process.env[key]) {
        context.addIssue({
          code: "custom",
          message: `${key} must be configured for Vercel deployments`,
          path: [key],
        });
      }
    }
  }
});

export const env = envSchema.parse(process.env);
