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
const success_response_1 = require("./common/exceptions/success.response");
const application_exception_1 = require("./common/exceptions/application.exception");
const stream_1 = require("stream");
const util_1 = require("util");
const s3_service_1 = require("./common/services/s3.service");
const socket_io_1 = require("socket.io");
const token_service_1 = require("./common/services/token.service");
const posts_1 = require("./modules/posts");
const s3GetFile = (0, util_1.promisify)(stream_1.pipeline);
const bootstrap = async () => {
    const app = (0, express_1.default)();
    app.use((0, cors_1.default)(), express_1.default.json());
    await (0, connection_1.default)();
    services_1.redisService.redisConnect();
    app.get("uploads/*path", async (req, res) => {
        let { download, filename } = req.query;
        let { path } = req.params;
        if (path.length == 0) {
            throw new application_exception_1.BadRequestException("File path is required");
        }
        let key = path.join("/");
        let { Body, ContentType } = await s3_service_1.s3Service.getAsset({ Key: key });
        s3GetFile(Body, res);
        res.setHeader("Content-Typre", ContentType || "application/octet-stream");
        res.set("Cross-Origin-Resource_Policy", "cross-origin");
        if (download == "true") {
            res.setHeader("Content-Disposition", `attachment;filename= "${filename || key.split("/").pop()}"`);
        }
        (0, success_response_1.SuccessResponse)({ res, message: "user profile data", data: key });
    });
    app.get("presign/*path", async (req, res) => {
        let { download, filename } = req.query;
        let { path } = req.params;
        if (path.length == 0) {
            throw new application_exception_1.BadRequestException("File path is required");
        }
        let key = path.join("/");
        let url = await s3_service_1.s3Service.createPresignFetchURL({
            Key: key,
            filename,
            download,
        });
        (0, success_response_1.SuccessResponse)({ res, message: "user profile data", data: url });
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
    app.use("/auth", auth_1.authRouter);
    app.use("/user", user_1.userRouter);
    app.use("/posts", posts_1.postRouter);
    app.use(error_middleware_1.globalErrorHandler);
    const HTTPServer = app.listen(env_service_1.env.port, () => {
        console.log(`Server is running on port ${env_service_1.env.port}`);
    });
    const io = new socket_io_1.Server(HTTPServer, { cors: { origin: "*" } });
    let connections = [];
    io.on("connection", (socket) => {
        connections.push(socket.id);
        let tokenService = new token_service_1.TokenService();
        let decoded = tokenService.decodeToken(socket.handshake.auth.token);
        connections.push({ socketId: socket.id, userId: decoded.id });
        console.log(connections);
        socket.on("sayHi", (data) => {
            console.log(data);
            console.log(`received say hi event with data ${data} `);
            socket.emit("sayHi", "test from backend");
        });
    });
};
exports.bootstrap = bootstrap;
