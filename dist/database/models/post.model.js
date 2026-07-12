"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const enums_1 = require("../../common/enums");
const postSchema = new mongoose_1.default.Schema({
    userId: { type: mongoose_1.default.Schema.Types.ObjectId, ref: "User" },
    attachments: [{ type: String }],
    content: {
        type: String,
        required: function () {
            return this.attachments?.length == 0;
        },
    },
    // likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    tags: [{ type: mongoose_1.default.Schema.Types.ObjectId, ref: "User" }],
    restoredAt: { type: Date },
    deletedAt: { type: Date },
    visibility: {
        type: String,
        enum: Object.values(enums_1.VisibilityEnum),
        default: enums_1.VisibilityEnum.Public,
    },
}, { timestamps: true, strictQuery: true });
postSchema.pre(["find", "findOne", "findOneAndUpdate"], async function () {
    let query = this.getQuery();
    let { admin } = query;
    if (!admin) {
        this.setQuery({ ...query, deletedAt: { $exists: false } });
    }
});
const postModel = mongoose_1.default.model("post", postSchema);
exports.default = postModel;
