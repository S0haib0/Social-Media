import { JwtPayload } from "jsonwebtoken";
import {
  NotFoundException,
  UnauthorizedException,
} from "../../../common/exceptions/application.exception";
import { TokenService } from "../../../common/services/token.service";
import userModel from "../../../database/models/user.model";
let tokenService = new TokenService();
let getAuthenticatedUserId = (context: any): string => {
  let authorization = context?.req?.headers?.authorization;
  if (!authorization) {
    throw new UnauthorizedException("not authorized");
  }
  let [flag, token] = authorization.split(" ");
  if (!flag || !token || flag !== "Bearer") {
    throw new UnauthorizedException("not authorized");
  }
  let decoded = tokenService.decodeToken(token) as JwtPayload;
  return decoded.id as string;
};

export let getUserResolver = async (
  _: any,
  args: any,
  context: any,
  info: any,
) => {
  getAuthenticatedUserId(context);
  let user = await userModel.findById(args.userId);
  return user;
};
export let getUsersResolver = async (_: any, args: any) => {
  let users = await userModel.find({});
  return users;
};

export let updateProfileResolver = async (_: any, args: any, context: any) => {
  let userId = getAuthenticatedUserId(context);

  let updates = Object.fromEntries(
    Object.entries(args.input).filter(([, value]) => value !== undefined),
  );

  let user = await userModel.findByIdAndUpdate(userId, updates, {
    new: true,
  });
  if (!user) {
    throw new NotFoundException("User not found");
  }
  return user;
};

export let deleteUserDataResolver = async (_: any, args: any, context: any) => {
  let userId = getAuthenticatedUserId(context);
  let deleted = await userModel.findByIdAndDelete(userId);

  return {
    message: deleted
      ? "Your account and data have been deleted."
      : "User not found",
  };
};
