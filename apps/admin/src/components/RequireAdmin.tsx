import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { clearAuth, getAuthToken } from "../api/client";

function hasValidAdminToken(token: string): boolean {
  try {
    const payloadSegment = token.split(".")[1];
    if (!payloadSegment) return false;
    const base64 = payloadSegment.replace(/-/g, "+").replace(/_/g, "/");
    const paddedBase64 = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");
    const payload = JSON.parse(atob(paddedBase64)) as { role?: unknown; exp?: unknown };
    return payload.role === "admin" && typeof payload.exp === "number" && payload.exp > Date.now() / 1000;
  } catch {
    return false;
  }
}

function RequireAdmin({ children }: { children: ReactNode }) {
  const token = getAuthToken();
  if (!token || !hasValidAdminToken(token)) {
    clearAuth();
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default RequireAdmin;
