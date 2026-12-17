import type { Request, Response } from "express";
import { z } from "zod";
import { env } from "../config/env";
import { toSafeAdmin } from "../models/admin.model";
import { verifyAdminCredentials } from "../services/auth.service";

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(1),
});

function regenerateSession(request: Request): Promise<void> {
  return new Promise((resolve, reject) => {
    request.session.regenerate((error) => (error ? reject(error) : resolve()));
  });
}

function saveSession(request: Request): Promise<void> {
  return new Promise((resolve, reject) => {
    request.session.save((error) => (error ? reject(error) : resolve()));
  });
}

export async function adminLogin(request: Request, response: Response): Promise<void> {
  const parsed = loginSchema.safeParse(request.body);

  if (!parsed.success) {
    response
      .status(400)
      .json({ success: false, message: "Enter a valid email address and password." });
    return;
  }

  const { email, password } = parsed.data;
  const admin = await verifyAdminCredentials(email, password);

  if (!admin) {
    response.status(401).json({ success: false, message: "Invalid email or password." });
    return;
  }

  await regenerateSession(request);
  request.session.adminId = admin.id;
  await saveSession(request);

  response.json({ success: true, admin: toSafeAdmin(admin) });
}

export function adminMe(request: Request, response: Response): void {
  if (!request.admin) {
    response.status(401).json({ success: false, message: "Authentication required." });
    return;
  }

  response.json({ success: true, admin: toSafeAdmin(request.admin) });
}

export function adminLogout(request: Request, response: Response): void {
  request.session.destroy((error) => {
    response.clearCookie(env.sessionCookieName, { path: "/" });

    if (error) {
      response.status(500).json({ success: false, message: "Unable to sign out. Please try again." });
      return;
    }

    response.json({ success: true, message: "Signed out successfully." });
  });
}
