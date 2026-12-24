import type { RequestHandler } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { AppError } from "../utils/AppError.js";

export const requireAuth: RequestHandler = (request, _response, next) => {
  const header = request.header("authorization");
  if (!header?.startsWith("Bearer ")) {
    next(new AppError(401, "Authentication required", "AUTH_REQUIRED"));
    return;
  }

  try {
    const payload = jwt.verify(header.slice(7), env.JWT_SECRET, {
      issuer: "resume-analyzer",
    });
    if (typeof payload === "string" || !payload.sub) {
      throw new Error("Invalid token payload");
    }
    request.auth = payload as typeof request.auth;
    next();
  } catch {
    next(new AppError(401, "Invalid or expired session", "INVALID_SESSION"));
  }
};
