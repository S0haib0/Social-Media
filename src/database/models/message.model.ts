import mongoose from "mongoose";
import { IMessage } from "../../common/interfaces/message.interface";

const messageSchema = new mongoose.Schema<IMessage>(
  {
    message: { type: String, required: true },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    receiverId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    roomId: { type: String },
  },
  { timestamps: true, strictQuery: true },
);

const messageModel = mongoose.model<IMessage>("message", messageSchema);
export default messageModel;
