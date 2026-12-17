import { apiRequest } from "./client";

export interface HealthResponse {
  success: boolean;
  application: string;
  api: string;
  database: { status: "connected" | "disconnected"; name?: string };
  environment: string;
  timestamp: string;
}

export async function fetchHealth(): Promise<HealthResponse> {
  return apiRequest<HealthResponse>("/api/health", { signal: AbortSignal.timeout(5000) });
}
