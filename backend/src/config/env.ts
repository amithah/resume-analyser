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
});

export const env = envSchema.parse(process.env);
