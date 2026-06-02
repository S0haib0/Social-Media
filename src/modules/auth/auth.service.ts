import { HydratedDocument, Model } from "mongoose";
import {
  AplicationException,
  BadRequestException,
  ConflictException,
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
import { ProviderEnum } from "../../common/enums";
import { TokenService } from "../../common/services/token.service";
import { OAuth2Client } from "google-auth-library";

class AuthService {
  private securityService: SecurityService;
  private redisService: RedisService;
  private userModel: Model<IUser>;
  private userRepository: DatabaseRepostitory<IUser>;
  private tokenService: TokenService;

  constructor() {
    this.userModel = userModel;
    this.userRepository = new DatabaseRepostitory(this.userModel);
    this.securityService = new SecurityService();
    this.tokenService = new TokenService();
    this.redisService = redisService;
  }
  async login(data: LoginDTO) {
    let { email, password } = data;
    console.log(data);
    
    let userExists = await this.userRepository.findOne({
      email,
      provider: ProviderEnum.System,
    });
    
    if (userExists) {
      let isMatched = await this.securityService.compareHash({
        planeText: password,
        hash: userExists.password,
      });
      if (isMatched) {
        let { accessToken, refreshToken } =
          this.tokenService.generateToken(userExists);
        return { userExists, accessToken, refreshToken };
      } else {
        throw new BadRequestException("password is incorrect");
      }
    }

    throw new BadRequestException("Invalid credentials");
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
  async signupMail(token: { idToken: string }) {
    const client = new OAuth2Client();
    const ticket = await client.verifyIdToken({
      idToken: token.idToken,
      audience:
        "1081862317057-huft7nnknul845ekgcf7c580bukktv4d.apps.googleusercontent.com",
    });
    const payload = ticket.getPayload();
    if (!payload || !payload.email) {
      throw new BadRequestException("Invalid token");
    }
    if (!payload.email_verified) {
      throw new BadRequestException("Email not verified");
    }
    let userExists = await this.userRepository.findOne({
      email: payload.email,
    });
    if (userExists) {
      throw new ConflictException("User already exists");
    } else {
      let addedUser = await this.userRepository.create({
        userName: payload.name!,
        email: payload.email!,
        provider: ProviderEnum.Google!,
      });
      if (addedUser) {
        return addedUser;
      } else {
        throw new BadRequestException("Signup failed");
      }
    }
  }
}

export default new AuthService();
