import { createServer } from "http";
import { createApp } from "./app";
import { env } from "@chatapp/env/server";
import { logger } from "./utils/logger";

const main = async () => {
  try {
    const app = createApp();
    const PORT = env.AUTH_SERVICE_PORT;
    const server = createServer(app);
    server.listen(PORT, () => {
      logger.info({ PORT }, "AUTH_SERVICE is running");
    });
  } catch (error) {
    logger.error({ error }, "There is problem in starting AUTH_SERVICE");
    process.exit(1);
  }
};
main();

