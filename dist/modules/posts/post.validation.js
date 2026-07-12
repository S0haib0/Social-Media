"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPostSchema = void 0;
const zod_1 = require("zod");
exports.createPostSchema = {
    body: zod_1.z
        .strictObject({
        content: zod_1.z.string().optional(),
        tags: zod_1.z.array(zod_1.z.string()).optional(),
        files: zod_1.z.array(zod_1.z.object()).optional(),
        visibility: zod_1.z.string().optional(),
    })
        .refine((value) => {
        if (!value.content?.length && !value.files?.length)
            return false;
        return true;
    }, { error: "content or files is required" })
        .optional(),
};
