import { VisibilityEnum } from "../enums";
import { IUser } from "./user.interface";

export interface IPost {
  userId: string | IUser;
  content?: string | undefined;
  attachments?: string[] | undefined;
  tags?: string[] | IUser[];
  likes?: string[] | IUser[];
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date;
  restoredAt?: Date;
  visibility?: VisibilityEnum | undefined;
}
