import { Types } from "mongoose";

export interface IMessage {
  message: string;
  userId: Types.ObjectId;
  receiverId: Types.ObjectId;
  roomId?: string;
}
