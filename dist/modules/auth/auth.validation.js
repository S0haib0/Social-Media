"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginSchema = exports.signupSchema = void 0;
const zod_1 = __importDefault(require("zod"));
exports.signupSchema = {
    body: zod_1.default
        .strictObject({
        userName: zod_1.default
            .string()
            .min(3, { error: "min length is 3" })
            .max(50, { error: "max length is 50" }),
        email: zod_1.default.email({ error: "Invalid email" }),
        password: zod_1.default
            .string()
            .min(6, { error: "min length is 6" })
            .max(50, { error: "max length is 50" }),
        confirmPassword: zod_1.default
            .string()
            .min(6, { error: "min length is 6" })
            .max(50, { error: "max length is 50" }),
        phone: zod_1.default.string().min(6).max(20),
    })
        .refine((data) => {
        return data.password == data.confirmPassword;
    }, { error: "Password does not match" }),
};
exports.loginSchema = {
    body: zod_1.default.strictObject({
        email: zod_1.default.email({ error: "Invalid email" }),
        password: zod_1.default
            .string()
            .min(6, { error: "min length is 6" })
            .max(50, { error: "max length is 50" }),
    }),
};
