import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import type { Request, RequestHandler } from "express";
import rateLimit from "express-rate-limit";
import { env } from "../config/env.js";

type SharedLimitOptions = {
  prefix: string;
  limit: number;
  window: `${number} m`;
  key: (request: Request) => string;
  message: string;
};

function createRedisClient() {
  const url = env.UPSTASH_REDIS_REST_URL;
  const token = env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  return new Redis({ url, token });
}

const redis = createRedisClient();

export function createRateLimit(options: SharedLimitOptions): RequestHandler {
  if (!redis) {
    return rateLimit({
      windowMs: Number.parseInt(options.window, 10) * 60 * 1000,
      limit: options.limit,
      standardHeaders: "draft-7",
      legacyHeaders: false,
    });
  }

  const limiter = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(options.limit, options.window),
    prefix: options.prefix,
  });

  return async (request, response, next) => {
    try {
      const result = await limiter.limit(options.key(request));
      response.setHeader("RateLimit-Limit", result.limit);
      response.setHeader("RateLimit-Remaining", result.remaining);
      response.setHeader(
        "RateLimit-Reset",
        Math.ceil(result.reset / 1000),
      );
      if (!result.success) {
        response.setHeader(
          "Retry-After",
          Math.max(1, Math.ceil((result.reset - Date.now()) / 1000)),
        );
        response.status(429).json({
          error: {
            code: "RATE_LIMITED",
            message: options.message,
          },
        });
        return;
      }
      next();
    } catch (error) {
      next(error);
    }
  };
}
