import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { env } from "../../../config/env.service";

export const generateHash = async (planeText: string): Promise<string> => {
  const hashPassword = await bcrypt.hash(planeText, +env.salt);
  return hashPassword;
};
export const compareHash = async ({
  planeText,
  hash,
}: {
  planeText: string;
  hash: string;
}): Promise<boolean> => {
  const isMatched = await bcrypt.compare(planeText, hash);
  return isMatched;
};

export const generateToken = (user: any): any => {
  let signature = undefined;
  let audience = undefined;
  let refreshSignature = undefined;
  switch (user.role) {
    case "0":
      signature = env.adminSignature;
      refreshSignature = env.refreshAdminSignature;
      audience = "Admin";
      break;
    default:
      signature = env.userSignature;
      refreshSignature = env.refreshUserSignature;
      audience = "User";
      break;
  }
  let token = jwt.sign({ id: user._id }, signature, {
    audience,
    expiresIn: "30m",
  });
  let refreshToken = jwt.sign({ id: user._id }, refreshSignature, {
    expiresIn: "1y",
    audience,
  });
  return { token, refreshToken };
};

export const decodeToken = ({
  token,
  decoded,
}: {
  token: string;
  decoded: any;
}): any => {
  let signature = undefined;
  switch (decoded.aud) {
    case "Admin":
      signature = env.adminSignature;
      break;
    default:
      signature = env.userSignature;
      break;
  }
  let decodedData = jwt.verify(token, signature);
  return decodedData;
};
export const decodeRefreshToken = (refreshToken: string) => {
  let decoded = jwt.decode(refreshToken);
  let refreshSignature = undefined;
  if (!decoded) {
    throw new Error("Invalid refresh token");
  }
  switch (decoded) {
    case "Admin":
      refreshSignature = env.refreshAdminSignature;
      break;
    default:
      refreshSignature = env.refreshUserSignature;
      break;
  }
  let decodedData = jwt.verify(refreshToken, refreshSignature);
  return decodedData;
};
