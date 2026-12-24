import mammoth from "mammoth";
import pdfParse from "pdf-parse";
import { AppError } from "../utils/AppError.js";

export type ResumeFile = {
  buffer: Buffer;
  originalname: string;
  mimetype: string;
};

function normalizeText(text: string) {
  return text
    .replace(/\r\n?/g, "\n")
    .replace(/[^\S\n]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export async function extractResumeText(file: ResumeFile) {
  const lowerName = file.originalname.toLowerCase();
  let text = "";

  if (lowerName.endsWith(".pdf") || file.mimetype === "application/pdf") {
    if (file.buffer.subarray(0, 5).toString("ascii") !== "%PDF-") {
      throw new AppError(400, "The uploaded PDF is invalid", "INVALID_PDF");
    }
    const result = await pdfParse(file.buffer);
    text = result.text;
  } else if (
    lowerName.endsWith(".docx") ||
    file.mimetype === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  ) {
    if (file.buffer.subarray(0, 2).toString("hex") !== "504b") {
      throw new AppError(400, "The uploaded DOCX is invalid", "INVALID_DOCX");
    }
    const result = await mammoth.extractRawText({ buffer: file.buffer });
    text = result.value;
  } else {
    throw new AppError(400, "Only PDF and DOCX files are supported", "UNSUPPORTED_FILE");
  }

  text = normalizeText(text);
  if (text.length < 30) {
    throw new AppError(
      422,
      "No usable resume text was found. Try a text-based PDF or DOCX.",
      "EMPTY_RESUME",
    );
  }
  if (text.length > 100_000) {
    text = text.slice(0, 100_000);
  }
  return text;
}
