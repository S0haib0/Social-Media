import { TokenService } from "../../../common/services/token.service";
import userModel from "../../../database/models/user.model";
let tokenService = new TokenService();

export let getUserResolver = async (
  _: any,
  args: any,
  context: any,
  info: any,
) => {
  let token = context.req.headers.authorization.split(" ")[1];
  let data = tokenService.decodeToken(token);
  let user = await userModel.findById(args.userId);
  return user;
};
export let getUsersResolver = async (_: any, args: any) => {
  let users = await userModel.find({});
  return users;
};
