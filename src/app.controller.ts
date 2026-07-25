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
import {
  GraphQLID,
  GraphQLInt,
  GraphQLList,
  GraphQLNonNull,
  GraphQLObjectType,
  GraphQLSchema,
  GraphQLString,
} from "graphql";
import { createHandler } from "graphql-http/lib/use/express";
import userModel from "./database/models/user.model";
import { schema } from "./modules/schema.gql";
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
  let connections = [];
  io.on("connection", (socket) => {
    connections.push(socket.id);
    let tokenService = new TokenService();
    let decoded = tokenService.decodeToken(
      socket.handshake.auth.token,
    ) as JwtPayload;
    connections.push({ socketId: socket.id, userId: decoded.id });
    console.log(connections);

    socket.on("sayHi", (data) => {
      console.log(data);
      console.log(`received say hi event with data ${data} `);
      socket.emit("sayHi", "test from backend");
    });
  });
};
