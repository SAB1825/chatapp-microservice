import { createServer } from "http";
import { createApp } from "./app";
import { env } from "@chatapp/env/auth";
import { logger } from "./utils/logger";

const main = async () => {
  try {
    const app = createApp();
    const PORT = env.AUTH_SERVICE_PORT;
    const server = createServer(app);

    server.listen(PORT, () => {
      logger.info({ PORT }, "AUTH_SERVICE is running");
    });

    const shutdown = () => {
      logger.info("Shutting down AUTH_SERVICE...");
      Promise.all([])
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
