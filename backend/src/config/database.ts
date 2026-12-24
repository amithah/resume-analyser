import mongoose from "mongoose";
import { env } from "./env.js";

export async function connectDatabase() {
  await mongoose.connect(env.MONGODB_URI, {
    dbName: env.MONGODB_DATABASE,
  });
  console.info(`MongoDB connected to database "${env.MONGODB_DATABASE}"`);
}
