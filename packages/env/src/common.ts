import "dotenv/config";
import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";
import {
  baseEnv,
  EnvLevels,
  LogLevels,
  isProduction,
  isDevelopment,
  isTest,
  type EnvLevel,
  type LogLevel,
  type BaseEnv,
} from "./base.js";

export const commonEnv = createEnv({
  extends: [baseEnv],
  server: {
    SERVICE_NAME: z.string().default("service").describe("Service identifier"),
    SERVICE_VERSION: z.string().optional().describe("Service version"),
    SHUTDOWN_TIMEOUT: z.coerce.number().default(30000),
    HEALTH_CHECK_PORT: z.coerce.number().default(8080),
  } as const,
  runtimeEnv: process.env,
  emptyStringAsUndefined: true,
});

export type CommonEnv = BaseEnv &
  z.infer<typeof commonEnv> &
  Record<string, string | number | boolean | undefined>;

export {
  baseEnv,
  EnvLevels,
  LogLevels,
  isProduction,
  isDevelopment,
  isTest,
};
export type { EnvLevel, LogLevel, BaseEnv };
