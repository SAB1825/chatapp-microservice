import { createServer } from "http";
import { createApp } from "./app";
import { authEnv } from "@chatapp/env/auth";
import { logger } from "./utils/logger";
import { connectAuthDb, closeAuthDb } from "@chatapp/db";

const main = async () => {
  try {
    await connectAuthDb();

    const app = createApp();
    const PORT = authEnv.AUTH_SERVICE_PORT;
    const server = createServer(app);

    server.listen(PORT, () => {
      logger.info({ PORT }, "AUTH_SERVICE is running");
    });

    const shutdown = async () => {
      logger.info("Shutting down AUTH_SERVICE...");
      Promise.all([await closeAuthDb()])
        .catch((error) => {
          logger.error({ error }, "Error in shutting down the AUTH_SERVICE");
        })
        .finally(() => {
          server.close(() => process.exit(1));
        });
    };
    process.on("SIGINT", shutdown);
    process.on("SIGTERM", shutdown);
  } catch (error) {
    logger.error({ error }, "There is problem in starting AUTH_SERVICE");
    process.exit(1);
  }
};
void main();
