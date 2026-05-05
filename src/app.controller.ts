import express from "express";
import cors from "cors";
import type { Express } from "express";
import { authRouter } from "./modules/auth";
import { userRouter } from "./modules/user";
import { globalErrorHandler } from "./middleware/error.middleware";
import { env } from "./config/env.service";
import DBConnection from "./database/connection";
import { redisService } from "./common/services";

export const bootstrap = async () => {
  const app: Express = express();
  app.use(cors(), express.json());
  await DBConnection();
  redisService.redisConnect();
  app.use("/auth", authRouter);
  app.use("/user", userRouter);
  app.use(globalErrorHandler);

  app.listen(env.port, () => {
    console.log(`Server is running on port ${env.port}`);
  });
};
