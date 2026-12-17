import "dotenv/config";
import { randomBytes } from "node:crypto";
import { z } from "zod";

const environmentSchema = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(5000),
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  MONGODB_URI: z.string().min(1).optional(),
  API_ONLY_MODE: z.enum(["true", "false"]).default("false"),
  CORS_ORIGINS: z.string().default(
    "http://localhost:5173,http://127.0.0.1:5173,http://localhost:5174,http://127.0.0.1:5174",
  ),
  SESSION_SECRET: z.string().min(1).optional(),
  SESSION_COOKIE_NAME: z.string().min(1).default("harghar_admin.sid"),
  SESSION_TTL_HOURS: z.coerce.number().positive().default(2),
  SESSION_SAME_SITE: z.enum(["lax", "strict", "none"]).default("lax"),
});

const parsed = environmentSchema.safeParse(process.env);
if (!parsed.success) {
  console.error("Invalid server environment:", z.treeifyError(parsed.error));
  process.exit(1);
}

if (parsed.data.API_ONLY_MODE !== "true" && !parsed.data.MONGODB_URI) {
  console.error("MONGODB_URI is required unless API_ONLY_MODE=true.");
  process.exit(1);
}

const isProduction = parsed.data.NODE_ENV === "production";

if (isProduction && (!parsed.data.SESSION_SECRET || parsed.data.SESSION_SECRET.length < 32)) {
  console.error("SESSION_SECRET with at least 32 characters is required in production.");
  process.exit(1);
}

if (!parsed.data.SESSION_SECRET && !isProduction) {
  console.warn(
    "SESSION_SECRET is not set; using an ephemeral development secret. Admin sessions reset when the API restarts.",
  );
}

export const env = {
  port: parsed.data.PORT,
  nodeEnv: parsed.data.NODE_ENV,
  isProduction,
  mongoUri: parsed.data.MONGODB_URI,
  apiOnlyMode: parsed.data.API_ONLY_MODE === "true",
  corsOrigins: parsed.data.CORS_ORIGINS.split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
  sessionSecret: parsed.data.SESSION_SECRET ?? randomBytes(48).toString("hex"),
  sessionCookieName: parsed.data.SESSION_COOKIE_NAME,
  sessionTtlMs: parsed.data.SESSION_TTL_HOURS * 60 * 60 * 1000,
  sessionSameSite: parsed.data.SESSION_SAME_SITE,
};
