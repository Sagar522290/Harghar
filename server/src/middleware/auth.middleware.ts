import type { RequestHandler } from "express";
import { env } from "../config/env";
import { AdminModel, ADMIN_ROLES } from "../models/admin.model";

function unauthorized(response: Parameters<RequestHandler>[1]): void {
  response.status(401).json({ success: false, message: "Authentication required." });
}

export const requireAdmin: RequestHandler = async (request, response, next) => {
  const adminId = request.session?.adminId;

  if (!adminId) {
    unauthorized(response);
    return;
  }

  const admin = await AdminModel.findById(adminId);

  if (!admin || !ADMIN_ROLES.includes(admin.role)) {
    request.session.destroy(() => undefined);
    unauthorized(response);
    return;
  }

  request.admin = admin;
  next();
};
