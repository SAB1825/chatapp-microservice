import "dotenv/config";
import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";
import { baseEnv, type BaseEnv } from "./base.js";

const authDbSchema = {
  AUTH_DB_URL: z.string().url().describe("MySQL auth database connection URL"),
  AUTH_DB_SSL: z.coerce.boolean().default(false).describe("Use SSL for auth DB"),
  AUTH_DB_POOL_MIN: z.coerce.number().min(1).max(20).default(2),
  AUTH_DB_POOL_MAX: z.coerce.number().min(1).max(50).default(10),
  AUTH_DB_POOL_ACQUIRE_TIMEOUT: z.coerce.number().default(30000),
} as const;

export const authDbEnv = createEnv({
  extends: [baseEnv],
  server: authDbSchema,
  runtimeEnv: process.env,
  emptyStringAsUndefined: true,
});

export type AuthDbEnv = BaseEnv &
  z.infer<typeof authDbEnv> &
  Record<string, string | number | boolean | undefined>;

export const requiredAuthDbVars = ["AUTH_DB_URL"] as const;

export function validateAuthDbEnv(): void {
  const missing: string[] = [];
  for (const key of requiredAuthDbVars) {
    if (!process.env[key]) {
      missing.push(key);
    }
  }
  if (missing.length > 0) {
    throw new Error(
      `\n❌ Missing required auth database environment variables:\n  ${missing.join("\n  ")}\n`
    );
  }
}

export function getAuthDbConfig() {
  return {
    url: authDbEnv.AUTH_DB_URL,
    ssl: authDbEnv.AUTH_DB_SSL,
    pool: {
      min: authDbEnv.AUTH_DB_POOL_MIN,
      max: authDbEnv.AUTH_DB_POOL_MAX,
      acquireTimeout: authDbEnv.AUTH_DB_POOL_ACQUIRE_TIMEOUT,
    },
  };
}
