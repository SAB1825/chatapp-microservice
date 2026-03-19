import "dotenv/config";
import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";
import { baseEnv, type BaseEnv } from "./base.js";

const authServiceSchema = {
  AUTH_SERVICE_PORT: z.coerce
    .number()
    .min(1024)
    .max(65535)
    .default(3000)
    .describe("Port for auth service"),
  AUTH_SERVICE_HOST: z.string().default("0.0.0.0").describe("Host to bind"),
  AUTH_DB_URL: z.string().url().describe("MySQL database connection URL"),
  AUTH_DB_SSL: z.coerce.boolean().default(false).describe("Use SSL for database"),
  AUTH_DB_POOL_MIN: z.coerce.number().min(1).max(20).default(2),
  AUTH_DB_POOL_MAX: z.coerce.number().min(1).max(50).default(10),
  AUTH_DB_POOL_ACQUIRE_TIMEOUT: z.coerce.number().default(30000),
  CORS_ORIGIN: z
    .string()
    .describe("Allowed CORS origins (comma-separated or * for all)"),
  CORS_CREDENTIALS: z.coerce.boolean().default(true),
  JWT_SECRET: z.string().min(32).describe("Secret for JWT signing"),
  JWT_EXPIRES_IN: z.string().default("7d"),
  JWT_REFRESH_EXPIRES_IN: z.string().default("30d"),
  RATE_LIMIT_WINDOW_MS: z.coerce.number().default(900000),
  RATE_LIMIT_MAX_REQUESTS: z.coerce.number().default(100),
  SESSION_SECRET: z.string().min(32).describe("Secret for session encryption"),
  SESSION_MAX_AGE: z.coerce.number().default(604800000),
} as const;

export const authServiceEnv = createEnv({
  extends: [baseEnv],
  server: authServiceSchema,
  runtimeEnv: process.env,
  emptyStringAsUndefined: true,
});

export type AuthServiceEnv = BaseEnv &
  z.infer<typeof authServiceEnv> &
  Record<string, string | number | boolean | undefined>;

export const authEnv = authServiceEnv;

export const requiredAuthVars = [
  "AUTH_DB_URL",
  "JWT_SECRET",
  "SESSION_SECRET",
  "CORS_ORIGIN",
] as const;

export function validateAuthEnv(): void {
  const missing: string[] = [];
  for (const key of requiredAuthVars) {
    if (!process.env[key]) {
      missing.push(key);
    }
  }
  if (missing.length > 0) {
    throw new Error(
      `\n❌ Missing required auth service environment variables:\n  ${missing.join("\n  ")}\n`
    );
  }
}

export function getAuthConfig() {
  return {
    db: {
      url: authServiceEnv.AUTH_DB_URL,
      ssl: authServiceEnv.AUTH_DB_SSL,
      pool: {
        min: authServiceEnv.AUTH_DB_POOL_MIN,
        max: authServiceEnv.AUTH_DB_POOL_MAX,
        acquireTimeout: authServiceEnv.AUTH_DB_POOL_ACQUIRE_TIMEOUT,
      },
    },
    server: {
      host: authServiceEnv.AUTH_SERVICE_HOST,
      port: authServiceEnv.AUTH_SERVICE_PORT,
    },
    cors: {
      origin: authServiceEnv.CORS_ORIGIN,
      credentials: authServiceEnv.CORS_CREDENTIALS,
    },
    jwt: {
      secret: authServiceEnv.JWT_SECRET,
      expiresIn: authServiceEnv.JWT_EXPIRES_IN,
      refreshExpiresIn: authServiceEnv.JWT_REFRESH_EXPIRES_IN,
    },
    session: {
      secret: authServiceEnv.SESSION_SECRET,
      maxAge: authServiceEnv.SESSION_MAX_AGE,
    },
    rateLimit: {
      windowMs: authServiceEnv.RATE_LIMIT_WINDOW_MS,
      max: authServiceEnv.RATE_LIMIT_MAX_REQUESTS,
    },
  };
}
