import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

export const EnvLevels = ["development", "staging", "production", "test"] as const;
export type EnvLevel = (typeof EnvLevels)[number];

export const LogLevels = ["debug", "info", "warn", "error"] as const;
export type LogLevel = (typeof LogLevels)[number];

const serverBase = {
  NODE_ENV: z
    .enum(EnvLevels)
    .default("development")
    .describe("Application environment"),
  LOG_LEVEL: z
    .enum(LogLevels)
    .default("info")
    .describe("Logging verbosity"),
  LOG_FORMAT: z
    .enum(["json", "pretty"])
    .default("pretty")
    .describe("Log output format"),
} as const;

export const baseEnv = createEnv({
  server: serverBase,
  runtimeEnv: process.env,
  emptyStringAsUndefined: true,
});

export type BaseEnv = z.infer<typeof baseEnv>;

export function isProduction(): boolean {
  return baseEnv.NODE_ENV === "production";
}

export function isDevelopment(): boolean {
  return baseEnv.NODE_ENV === "development";
}

export function isTest(): boolean {
  return baseEnv.NODE_ENV === "test";
}
