/// <reference path="../backend/src/types/express.d.ts" />

import type { Request, Response } from "express";
import app from "../backend/src/app.js";
import { connectDatabase } from "../backend/src/config/database.js";

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(
  request: Request,
  response: Response,
) {
  try {
    await connectDatabase();
    app(request, response);
  } catch (error) {
    console.error("API request initialization failed", error);
    if (!response.headersSent) {
      response.status(503).json({
        error: {
          code: "SERVICE_UNAVAILABLE",
          message: "The API could not connect to its database.",
        },
      });
    }
  }
}
