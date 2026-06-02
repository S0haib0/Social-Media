import jwt from "jsonwebtoken";
import { env } from "../../config/env.service";
export class TokenService {
  constructor() {}
  generateToken(user: any): { accessToken: string; refreshToken: string } {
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
    let accessToken = jwt.sign({ id: user._id }, signature, {
      audience,
      expiresIn: "30m",
    });
    let refreshToken = jwt.sign({ id: user._id }, signature, {
      audience,
      expiresIn: "1y",
    });
    return { accessToken, refreshToken };
  }
  decodeToken(token: string) {
    let decoded = jwt.decode(token) as jwt.JwtPayload;
    console.log(decoded);
    let signature = undefined;
    switch (decoded!.aud) {
      case "Admin":
        signature = env.adminSignature;
        break;
      default:
        signature = env.userSignature;
        break;
    }
    let decodedData = jwt.verify(token, signature);
    return decodedData;
  }
  decodeRefreshToken(refreshToken: string): string | jwt.JwtPayload {
    let decoded = jwt.decode(refreshToken) as jwt.JwtPayload;
    console.log(decoded);
    
    let refreshSignature = undefined;
    switch (decoded.aud) {
      case "Admin":
        refreshSignature = env.refreshAdminSignature;
        break;
      default:
        refreshSignature = env.refreshUserSignature;
        break;
    }
    let decodedData = jwt.verify(refreshToken, refreshSignature);
    return decodedData;
  }
}
