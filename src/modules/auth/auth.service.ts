import { HydratedDocument, Model } from "mongoose";
import {
  AplicationException,
  BadRequestException,
  NotFoundException,
} from "../../common/exceptions/application.exception";
import { IUser } from "../../common/interfaces";
import { LoginDTO, SignupDTO } from "./auth.dto";
import userModel from "../../database/models/user.model";
import { DatabaseRepostitory } from "../../database/repository/base.repository";
import {
  compareHash,
  generateHash,
} from "../../common/utils/security/security.service";
import { SecurityService } from "../../common/services/security.service";
import { sendEmail } from "../../common/utils/email/sendEmail";
import {
  RedisService,
  redisService,
} from "../../common/services/redis.service";

class AuthService {
  private securityService: SecurityService;
  private redisService: RedisService;
  private userModel: Model<IUser>;
  private userRepository: DatabaseRepostitory<IUser>;
  constructor() {
    this.userModel = userModel;
    this.userRepository = new DatabaseRepostitory(this.userModel);
    this.securityService = new SecurityService();
    this.redisService = redisService;
  }
  async login(data: LoginDTO): Promise<HydratedDocument<IUser> | null> {
    let result = await this.userRepository.findOne(
      { email: data.email },
      { email: 0 },
    );
    if (!result) {
      throw new NotFoundException("User not found");
    }
    let isMatched = await this.securityService.compareHash({
      planeText: data.password,
      hash: result.password,
    });
    if (!isMatched) {
      throw new BadRequestException("Invalid password");
    }

    return result;
  }
  async signup(data: SignupDTO): Promise<IUser> {
    data.password = await this.securityService.generateHash(data.password);
    let result: HydratedDocument<IUser> =
      await this.userRepository.create(data);
    if (!result) {
      throw new BadRequestException("Signup failed");
    }
    let code = Math.floor(Math.random() * 10000);
    let hashOTP = await this.securityService.generateHash(String(code));
    await this.redisService.set({
      key: `otp::${result._id}`,
      value: hashOTP,
      ttl: 5 * 60,
    });
    await sendEmail({
      to: data.email,
      subject: "signup",
      html: `<h1>hello ${data.userName}</h1>`,
    });
    return result;
  }
  async verifyEmail({ code, email }: { code: string; email: string }) {
    let user = await this.userRepository.findOne({ email });
    if (user?.confirmEmail) {
      return { message: "email already verified" };
    }
    if (!user) {
      return new NotFoundException("user not found");
    }
    let redisCode = await this.redisService.get(`otp::${user._id}`);
    if (!redisCode) {
      return new BadRequestException("Invalid or expired code");
    }
    if (
      await this.securityService.compareHash({
        planeText: code,
        hash: redisCode,
      })
    ) {
      await this.userRepository.findOneAndUpdate(
        { _id: user._id },
        { confirmEmail: true },
        { new: true },
      );
      this.redisService.redisDelete(`otp::${user._id}`);
    } else {
      return new BadRequestException("invalid code");
    }
    return user;
  }
}

export default new AuthService();
