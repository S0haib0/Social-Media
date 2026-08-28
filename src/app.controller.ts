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
import { Server } from "socket.io";
import { TokenService } from "./common/services/token.service";
import { connect } from "http2";
import { JwtPayload } from "jsonwebtoken";
import { postRouter } from "./modules/posts";
import { createHandler } from "graphql-http/lib/use/express";
import { schema } from "./modules/schema.gql";
import { graphQLAuth } from "./middleware/auth.middleware";
import messageModel from "./database/models/message.model";
const s3GetFile = promisify(pipeline);
export const bootstrap = async () => {
  const app: Express = express();
  app.use(cors(), express.json());
  await DBConnection();
  redisService.redisConnect();

  app.use(
    "/graphql",
    createHandler({
      schema: schema,
      context: (req) => {
        return { req };
      },
    }),
  );

  // app.get("uploads/*path", async (req: Request, res: Response) => {
  //   let { download, filename } = req.query;
  //   let { path } = req.params as { path: string[] };
  //   if (path.length == 0) {
  //     throw new BadRequestException("File path is required");
  //   }
  //   let key = path.join("/");
  //   let { Body: body, ContentType: contentType } = await s3Service.getAsset({
  //     Key: key,
  //   });
  //   s3GetFile(body as NodeJS.ReadableStream, res);
  //   res.setHeader("Content-Type", contentType || "application/octet-stream");
  //   res.set("Cross-Origin-Resource_Policy", "cross-origin");
  //   if (download == "true") {
  //     res.setHeader(
  //       "Content-Disposition",
  //       `attachment;filename= "${filename || key.split("/").pop()}"`,
  //     );
  //   }
  //   SuccessResponse({ res, message: "user profile data", data: key });
  // });
  // app.get("presign/*path", async (req: Request, res: Response) => {
  //   let { download, filename } = req.query as {
  //     download: string;
  //     filename: string;
  //   };
  //   let { path } = req.params as { path: string[] };
  //   if (path.length == 0) {
  //     throw new BadRequestException("File path is required");
  //   }
  //   let key = path.join("/");
  //   let url = await s3Service.createPresignFetchURL({
  //     Key: key,
  //     filename,
  //     download,
  //   });
  //   SuccessResponse({ res, message: "user profile data", data: url });
  //   res.setHeader("Content-Type", "application/json");
  //   res.set("Cross-Origin-Resource_Policy", "cross-origin");
  //   if (download == "true") {
  //     res.setHeader(
  //       "Content-Disposition",
  //       `attachment;filename= "${filename || key.split("/").pop()}"`,
  //     );
  //   }
  //   SuccessResponse({ res, message: "user profile data", data: key });
  // });
  app.use("/auth", authRouter);
  app.use("/users", userRouter);
  app.use("/posts", postRouter);
  app.use(globalErrorHandler);

  const HTTPServer = app.listen(env.port, () => {
    console.log(`Server is running on port ${env.port}`);
  });
  const io = new Server(HTTPServer, { cors: { origin: "*" } });

  io.on("connection", async (socket) => {
    let connections = new Map();
    console.log(socket.id);
    socket.on("joinRoom", (roomId) => {
      socket.join(roomId);
    });
    socket.on("sendMessage", (data) => {
      let { message, userId, receiverId, roomId } = data;
      let addedMessage = messageModel.create(data);
      socket.to(roomId).emit("showMessage", data);
    });
    socket.on("showTyping", (data) => {
      socket.to(data.roomId).emit("displayTyping", data);
    });
    socket.on("removeTyping", (data) => {
      socket.to(data.roomId).emit("removeTyping", data);
    });
    socket.on("disconnect", () => {
      console.log(`socket disconnected ${socket.id}`);
    });

    let token = socket.handshake.auth;
    let user = await graphQLAuth(token as unknown as string);
    let redisService;
  });
};
