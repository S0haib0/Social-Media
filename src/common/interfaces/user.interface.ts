import { Types } from "mongoose";
import { GendreEnum, ProviderEnum, RoleEnum } from "../enums";

export interface IUser {
  userName: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  profilePicture?: string;
  coverPicture?: string[];
  password: string;
  gendre?: GendreEnum;
  role?: RoleEnum;
  provider?: ProviderEnum;
  confirmEmail: boolean;
  createdAt?: Date;
  updatedAt?: Date;
  friends?:Types.ObjectId[];
}
