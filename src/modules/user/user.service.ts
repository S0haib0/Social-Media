import { HydratedDocument, Types } from "mongoose";
import { NotFoundException } from "../../common/exceptions/application.exception";
import { IUser } from "../../common/interfaces";
import userModel from "../../database/models/user.model";
import { DatabaseRepostitory } from "../../database/repository/base.repository";
import { s3Service } from "../../common/services/s3.service";
import { MulterEnum } from "../../common/enums/multer.enums";
import { sendNotificationFirebase } from "../../common/services/firebase.service";
import { env } from "../../config/env.service";

export class UserService {
  private userRepository: DatabaseRepostitory<IUser>;
  constructor() {
    this.userRepository = new DatabaseRepostitory<IUser>(userModel);
  }
  async getUserProfile(data: string) {
    let userData = await this.userRepository.findById(data).select("-password");
    if (!userData) {
      throw new NotFoundException("User not found");
    }
    return userData;
  }
  async updateProfile(
    data: string,
    file?: Express.Multer.File,
  ): Promise<{ userData: HydratedDocument<IUser>; url: string }> {
    let userData = await this.userRepository.findById(data).select("-password");
    if (!userData) {
      throw new NotFoundException("User not found");
    }
    if (userData.profilePicture) {
      await s3Service.deleteAsset({ Key: userData.profilePicture });
    }

    let { url, key } = await s3Service.createPreSignedUrl({
      path: `${userData._id}/profile-pic`,
    });
    userData.profilePicture = key as string;
    await userData.save();
    return { userData, url };
  }
  async updateCoverPic(
    userId: string,
    files: Express.Multer.File[],
  ): Promise<HydratedDocument<IUser>> {
    let userData = await this.userRepository
      .findById(userId)
      .select("-password");
    if (!userData) {
      throw new NotFoundException("User not found");
    }
    if (files.length > 0) {
      let { key, result } = await s3Service.uploadAssets({
        storageKey: MulterEnum.diskStorage,
        path: `${userData._id}/cover-pic`,
        files,
      });
      userData.coverPicture = result as string[];
    }
    await userData.save();
    return userData;
  }
  async sendNotification(userId: string, token: string) {
    let user = await this.userRepository.findOneAndUpdate(
      { _id: new Types.ObjectId(userId) },
      {
        $addToSet: {
          tokens: token,
        },
      },
    );
    await sendNotificationFirebase(userId, {
      title: "Notification",
      body: "You have a new notification",
    });
    return user;
  }
}

export const userService = new UserService();
