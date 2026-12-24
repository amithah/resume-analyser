import bcrypt from "bcryptjs";
import jwt, { type SignOptions } from "jsonwebtoken";
import { env } from "../config/env.js";
import { User } from "../models/User.model.js";
import { AppError } from "../utils/AppError.js";

export type PublicUser = {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
};

function publicUser(user: Awaited<ReturnType<typeof findUserById>>): PublicUser {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    createdAt: user.createdAt,
  };
}

async function findUserById(id: string) {
  const user = await User.findById(id).lean();
  if (!user) throw new AppError(404, "User not found", "USER_NOT_FOUND");
  return user;
}

export function createToken(userId: string) {
  const options: SignOptions = { expiresIn: "7d", issuer: "resume-analyzer" };
  return jwt.sign({ sub: userId }, env.JWT_SECRET, options);
}

export async function registerUser(input: {
  name: string;
  email: string;
  password: string;
}) {
  const email = input.email.trim().toLowerCase();
  const existing = await User.findOne({ email }).lean();
  if (existing) {
    throw new AppError(409, "An account with this email already exists", "EMAIL_EXISTS");
  }

  const passwordHash = await bcrypt.hash(input.password, 12);
  const user = await User.create({
    name: input.name.trim(),
    email,
    passwordHash,
  });
  return {
    token: createToken(user._id.toString()),
    user: publicUser(await findUserById(user._id.toString())),
  };
}

export async function loginUser(input: { email: string; password: string }) {
  const email = input.email.trim().toLowerCase();
  const user = await User.findOne({ email }).select("+passwordHash");
  if (!user || !(await bcrypt.compare(input.password, user.passwordHash))) {
    throw new AppError(401, "Invalid email or password", "INVALID_CREDENTIALS");
  }

  return {
    token: createToken(user._id.toString()),
    user: publicUser(await findUserById(user._id.toString())),
  };
}

export async function getCurrentUser(userId: string) {
  return publicUser(await findUserById(userId));
}
