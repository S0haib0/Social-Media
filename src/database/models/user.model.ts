import mongoose, { Types } from "mongoose";
import { GendreEnum, ProviderEnum, RoleEnum } from "../../common/enums";
import { IUser } from "../../common/interfaces";

const userSchema = new mongoose.Schema<IUser>(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    profilePicture: { type: String },
    coverPicture: [{ type: String }],
    password: {
      type: String,
      required: function (this) {
        return this.provider === ProviderEnum.System;
      },
    },
    gendre: { type: Number, default: GendreEnum.Male },
    role: { type: Number, default: RoleEnum.user },
    provider: { type: Number, default: ProviderEnum.System },
    confirmEmail: { type: Boolean, default: false },
    friends: [{ type: Types.ObjectId, ref: "User" }],
  },
  {
    timestamps: true,
    toObject: {
      virtuals: true,
    },
  },
);

userSchema
  .virtual("userName")
  .set(function (value) {
    let [firstName, lastName] = value.split(" ");
    this.firstName = firstName;
    this.lastName = lastName;
  })
  .get(function () {
    return `${this.firstName} ${this.lastName}`;
  });

const userModel = mongoose.model<IUser>("User", userSchema);
export default userModel;
