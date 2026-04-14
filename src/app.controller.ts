import express from "express";
import cors from "cors";
import type { Express } from "express";
import { authRouter } from "./modules/auth";
import { globalErrorHandler } from "./middleware/error.middleware";
import { env } from "./config/env.service";
import DBConnection from "./database/connection";
export const bootstrap = async () => {
  const app: Express = express();
  app.use(cors(), express.json());
  await DBConnection();
  app.use("/auth", authRouter);
  app.use(globalErrorHandler);

  app.listen(env.port, () => {
    console.log(`Server is running on port ${env.port}`);
  });
};
