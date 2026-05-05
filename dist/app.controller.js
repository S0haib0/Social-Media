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
const bootstrap = async () => {
    const app = (0, express_1.default)();
    app.use((0, cors_1.default)(), express_1.default.json());
    await (0, connection_1.default)();
    services_1.redisService.redisConnect();
    app.use("/auth", auth_1.authRouter);
    app.use("/user", user_1.userRouter);
    app.use(error_middleware_1.globalErrorHandler);
    app.listen(env_service_1.env.port, () => {
        console.log(`Server is running on port ${env_service_1.env.port}`);
    });
};
exports.bootstrap = bootstrap;
