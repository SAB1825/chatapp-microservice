import cors from "cors";
import express, { type Application } from "express";
import helmet from "helmet";
import { errorHandler } from "@/middlewares/error.middleware";
export const createApp = (): Application => {
  const app = express();

  app.use(
    cors({
      origin: "*",
      methods: ["GET", "POST", "OPTIONS"],
    }),
  );

  app.use(helmet)
  app.use(express.json());
  app.use(express.json())
  app.use(express.urlencoded({ extended: true }))

  app.get("/", (_req, res) => {
    res.status(200).send("OK");
  });

  app.use(errorHandler)

  return app;
};
