import { HydratedDocument } from "mongoose";
import { NotFoundException } from "../../common/exceptions/application.exception";
import { IUser } from "../../common/interfaces";
import userModel from "../../database/models/user.model";
import { DatabaseRepostitory } from "../../database/repository/base.repository";
import { s3Service } from "../../common/services/s3.service";
import { MulterEnum } from "../../common/enums/multer.enums";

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
  ): Promise<HydratedDocument<IUser>> {
    let userData = await this.userRepository.findById(data).select("-password");
    if (!userData) {
      throw new NotFoundException("User not found");
    }
    if (file) {
      let result = await s3Service.uploadBigAsset({
        storageKey: MulterEnum.diskStorage,
        path: `${userData._id}/profile-pic`,
        file,
      });
      await userData.save();
    }
    return userData;
  }
}

export const userService = new UserService();
