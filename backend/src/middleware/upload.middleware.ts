import type { ErrorRequestHandler } from "express";
import multer from "multer";
import { AppError } from "../utils/AppError.js";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 4 * 1024 * 1024, files: 1 },
  fileFilter: (_request, file, callback) => {
    const allowedMimeTypes = new Set([
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ]);
    const allowedExtension = /\.(pdf|docx)$/i.test(file.originalname);
    if (!allowedExtension || !allowedMimeTypes.has(file.mimetype)) {
      callback(new AppError(400, "Only PDF and DOCX files are allowed", "INVALID_FILE_TYPE"));
      return;
    }
    callback(null, true);
  },
});

export const uploadResume = upload.single("resume");

export const handleUploadErrors: ErrorRequestHandler = (error, _request, _response, next) => {
  if (error instanceof multer.MulterError) {
    if (error.code === "LIMIT_FILE_SIZE") {
      next(new AppError(413, "Resume file must be 4 MB or smaller", "FILE_TOO_LARGE"));
      return;
    }
    next(new AppError(400, "The resume upload was invalid", "UPLOAD_ERROR"));
    return;
  }
  next(error);
};
