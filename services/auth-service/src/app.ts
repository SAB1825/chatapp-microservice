import { env } from "@chatapp/env/server";
import cors from "cors";
import express, { type Application } from "express";

export const createApp = (): Application => {
  const app = express();

  app.use(
    cors({
      origin: env.CORS_ORIGIN,
      methods: ["GET", "POST", "OPTIONS"],
    }),
  );

  app.use(express.json());

  app.get("/", (_req, res) => {
    res.status(200).send("OK");
  });

  return app;
};
