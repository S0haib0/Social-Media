import express from "express";
import cors from "cors";
import type { Express, Request, Response } from "express";
import { authRouter } from "./modules/auth";
import { userRouter } from "./modules/user";
import { globalErrorHandler } from "./middleware/error.middleware";
import { env } from "./config/env.service";
import DBConnection from "./database/connection";
import { redisService } from "./common/services";
import { SuccessResponse } from "./common/exceptions/success.response";
import { BadRequestException } from "./common/exceptions/application.exception";
import { pipeline } from "stream";
import { promisify } from "util";
import { s3Service } from "./common/services/s3.service";
const s3GetFile = promisify(pipeline);
export const bootstrap = async () => {
  const app: Express = express();
  app.use(cors(), express.json());
  await DBConnection();
  redisService.redisConnect();
  app.get("uploads/*path", async (req: Request, res: Response) => {
    let { download, filename } = req.query;
    let { path } = req.params as { path: string[] };
    if (path.length == 0) {
      throw new BadRequestException("File path is required");
    }
    let key = path.join("/");
    let { Body, ContentType } = await s3Service.getAsset({ Key: key });
    s3GetFile(Body as NodeJS.ReadableStream, res);
    res.setHeader("Content-Typre", ContentType || "application/octet-stream");
    res.set("Cross-Origin-Resource_Policy", "cross-origin");
    if (download == "true") {
      res.setHeader(
        "Content-Disposition",
        `attachment;filename= "${filename || key.split("/").pop()}"`,
      );
    }
    SuccessResponse({ res, message: "user profile data", data: key });
  });
  app.get("presign/*path", async (req: Request, res: Response) => {
    let { download, filename } = req.query as {
      download: string;
      filename: string;
    };
    let { path } = req.params as { path: string[] };
    if (path.length == 0) {
      throw new BadRequestException("File path is required");
    }
    let key = path.join("/");
    let url = await s3Service.createPresignFetchURL({
      Key: key,
      filename,
      download,
    });
    SuccessResponse({ res, message: "user profile data", data: url });
    // s3GetFile(Body as NodeJS.ReadableStream, res);
    // res.setHeader("Content-Typre", ContentType || "application/octet-stream");
    // res.set("Cross-Origin-Resource_Policy", "cross-origin");
    // if (download == "true") {
    //   res.setHeader(
    //     "Content-Disposition",
    //     `attachment;filename= "${filename || key.split("/").pop()}"`,
    //   );
    // }
    // SuccessResponse({ res, message: "user profile data", data: key });
  });
  app.use("/auth", authRouter);
  app.use("/user", userRouter);
  app.use(globalErrorHandler);

  app.listen(env.port, () => {
    console.log(`Server is running on port ${env.port}`);
  });
};
