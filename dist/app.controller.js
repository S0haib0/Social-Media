"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.bootstrap = void 0;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const auth_1 = require("./modules/auth");
const user_1 = require("./modules/user");
const error_middleware_1 = require("./middleware/error.middleware");
const env_service_1 = require("./config/env.service");
const connection_1 = __importDefault(require("./database/connection"));
const services_1 = require("./common/services");
const stream_1 = require("stream");
const util_1 = require("util");
const socket_io_1 = require("socket.io");
const posts_1 = require("./modules/posts");
const express_2 = require("graphql-http/lib/use/express");
const schema_gql_1 = require("./modules/schema.gql");
const auth_middleware_1 = require("./middleware/auth.middleware");
const message_model_1 = __importDefault(require("./database/models/message.model"));
const s3GetFile = (0, util_1.promisify)(stream_1.pipeline);
const bootstrap = async () => {
    const app = (0, express_1.default)();
    app.use((0, cors_1.default)(), express_1.default.json());
    await (0, connection_1.default)();
    services_1.redisService.redisConnect();
    app.use("/graphql", (0, express_2.createHandler)({
        schema: schema_gql_1.schema,
        context: (req) => {
            return { req };
        },
    }));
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
    app.use("/auth", auth_1.authRouter);
    app.use("/users", user_1.userRouter);
    app.use("/posts", posts_1.postRouter);
    app.use(error_middleware_1.globalErrorHandler);
    const HTTPServer = app.listen(env_service_1.env.port, () => {
        console.log(`Server is running on port ${env_service_1.env.port}`);
    });
    const io = new socket_io_1.Server(HTTPServer, { cors: { origin: "*" } });
    io.on("connection", async (socket) => {
        let connections = new Map();
        console.log(socket.id);
        socket.on("joinRoom", (roomId) => {
            socket.join(roomId);
        });
        socket.on("sendMessage", (data) => {
            let { message, userId, receiverId, roomId } = data;
            let addedMessage = message_model_1.default.create(data);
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
        let user = await (0, auth_middleware_1.graphQLAuth)(token);
        let redisService;
    });
};
exports.bootstrap = bootstrap;
