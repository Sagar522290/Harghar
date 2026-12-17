import type { RequestHandler } from "express";
import { env } from "../config/env";

const SAFE_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);

export const verifyRequestOrigin: RequestHandler = (request, response, next) => {
  if (SAFE_METHODS.has(request.method)) {
    next();
    return;
  }

  const origin = request.get("origin");

  if (origin && !env.corsOrigins.includes(origin)) {
    response.status(403).json({ success: false, message: "Request blocked by origin policy." });
    return;
  }

  next();
};
