import type { ErrorRequestHandler } from "express";

export const errorHandler: ErrorRequestHandler = (error, _request, response, next) => {
  console.error("Unhandled request error:", error);
  if (response.headersSent) {
    next(error);
    return;
  }

  const candidateStatus = error && typeof error === "object" ? error.status ?? error.statusCode : undefined;
  const status =
    typeof candidateStatus === "number" && Number.isInteger(candidateStatus) && candidateStatus >= 400 && candidateStatus < 600
      ? candidateStatus
      : 500;
  const message =
    status < 500 && error instanceof Error ? error.message : "An unexpected server error occurred.";
  response.status(status).json({ success: false, message });
};
