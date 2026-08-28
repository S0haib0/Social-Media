import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { BadRequestException } from "../common/exceptions/application.exception";
import { TokenService } from "../common/services/token.service";
import { redisService, RedisService } from "../common/services";
import userModel from "../database/models/user.model";
import { GraphQLError } from "graphql";

const tokenService = new TokenService();

declare global {
  namespace Express {
    interface Request {
      userId?: string;
      token?: string;
      decoded?: JwtPayload;
    }
  }
}

export const auth = async (req: Request, res: Response, next: NextFunction) => {
  let { authorization } = req.headers;
  if (!authorization) {
    throw new BadRequestException("not authorized");
  }
  let [flag, token] = authorization.split(" ");

  if (!flag || !token) {
    throw new BadRequestException("not authorized bozo");
  }
  switch (flag) {
    case "Basic":
      let basicData = Buffer.from(token, "base64").toString();
      let [email, password] = basicData.split(":");
      console.log(email, "  ", password);
      break;
    case "Bearer":
      if (!authorization) {
        throw new BadRequestException("not authorized");
      }
      let data = tokenService.decodeToken(token) as JwtPayload;
      console.log(data);
      let revoked = await redisService.get(
        redisService.createRevokeKey({ userId: data.id, token }),
      );
      if (revoked !== null) {
        throw new BadRequestException("already logged out");
      }
      req.userId = data.id;
      req.token = token;
      req.decoded = data;
      next();
    default:
      break;
  }
};

export let graphQLAuth = async (authorization: string) => {
  if (!authorization) {
    throw new BadRequestException("not authorized");
  }
  let [flag, token] = authorization.split(" ");
  let data = tokenService.decodeToken(token!) as JwtPayload;
  let user = await userModel.findById(data.id).select("-password");
  if (!user) {
    throw new GraphQLError("User not found");
  }
  return user;
};
