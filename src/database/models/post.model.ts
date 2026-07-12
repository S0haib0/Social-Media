import mongoose from "mongoose";
import { IPost } from "../../common/interfaces";
import { VisibilityEnum } from "../../common/enums";

const postSchema = new mongoose.Schema<IPost>(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    attachments: [{ type: String }],
    content: {
      type: String,
      required: function (this) {
        return this.attachments?.length == 0;
      },
    },
    // likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    tags: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    restoredAt: { type: Date },
    deletedAt: { type: Date },
    visibility: {
      type: String,
      enum: Object.values(VisibilityEnum),
      default: VisibilityEnum.Public,
    },
  },
  { timestamps: true, strictQuery: true },
);
postSchema.pre(["find", "findOne", "findOneAndUpdate"], async function () {
  let query = this.getQuery();
  let { admin } = query;
  if (!admin) {
    this.setQuery({ ...query, deletedAt: { $exists: false } });
  }
});
const postModel = mongoose.model<IPost>("post", postSchema);
export default postModel;
