import type { RequestHandler } from "express";
import { z } from "zod";
import {
  getCurrentUser,
  loginUser,
  registerUser,
} from "../services/auth.service.js";
import { AppError } from "../utils/AppError.js";

const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .max(72, "Password must be at most 72 characters")
  .regex(/[A-Za-z]/, "Password must include a letter")
  .regex(/[0-9]/, "Password must include a number");

export const registerSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(254),
  password: passwordSchema,
});

export const loginSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(1).max(72),
});

export const register: RequestHandler = async (request, response, next) => {
  try {
    const result = await registerUser(request.body);
    response.status(201).json(result);
  } catch (error) {
    next(error);
  }
};

export const login: RequestHandler = async (request, response, next) => {
  try {
    const result = await loginUser(request.body);
    response.json(result);
  } catch (error) {
    next(error);
  }
};

export const me: RequestHandler = async (request, response, next) => {
  try {
    if (!request.auth?.sub) {
      throw new AppError(401, "Authentication required", "AUTH_REQUIRED");
    }
    const user = await getCurrentUser(request.auth.sub);
    response.json({ user });
  } catch (error) {
    next(error);
  }
};
