import { HydratedDocument, Model } from "mongoose";
import {
  AplicationException,
  BadRequestException,
} from "../../common/exceptions/application.exception";
import { IUser } from "../../common/interfaces";
import { LoginDTO, SignupDTO } from "./auth.dto";
import userModel from "../../database/models/user.model";
import { DatabaseRepostitory } from "../../database/repository/base.repository";

class AuthService {
  private userModel: Model<IUser>;
  private userRepository: DatabaseRepostitory<IUser>;
  constructor() {
    this.userModel = userModel;
    this.userRepository = new DatabaseRepostitory(this.userModel);
  }
  async login(data: LoginDTO): Promise<HydratedDocument<IUser> | null> {
    let result = await this.userRepository.findOne(
      {
        email: data.email,
        password: data.password,
      },
      { password: 0 },
    );
    return result;
  }
  async signup(data: SignupDTO): Promise<IUser> {
    let result: HydratedDocument<IUser> =
      await this.userRepository.create(data);

    if (!result) {
      throw new BadRequestException("Signup failed");
    }
    return result;
  }
}

export default new AuthService();
