import { Sequelize } from "sequelize";
import { authDbEnv } from "@chatapp/env/db";
import { logger } from "../utils/logger";

export const sequelize = new Sequelize(authDbEnv.AUTH_DB_URL, {
  dialect: "mysql",
  logging:
    authDbEnv.NODE_ENV == "development"
      ? (msg: unknown) => {
          logger.debug({ sequelize: msg });
        }
      : false,
  define: {
    underscored: true,
    freezeTableName: true,
  },
});

export const connectAuthDb = async () => {
  await sequelize.authenticate();
  logger.info("Auth Database connection established successfully");
};

export const closeAuthDb = async () => {
  await sequelize.close();
  logger.info("Auth Database connection closed successfully");
};
