import "dotenv/config";
import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

export const env = createEnv({
  server: {
    NODE_ENV: z
      .enum(["development", "production", "test"])
      .default("development"),
    LOG_LEVEL: z.enum(["info", "error", "debug", "warn"]).default("info"),
  },
  runtimeEnv: process.env,
  emptyStringAsUndefined: true,
});
