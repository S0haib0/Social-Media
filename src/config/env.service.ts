import { config } from "dotenv";
import path from "path";

config({ path: path.resolve(`./.env.${process.env.NODE_ENV}`) });
const mongoURL = process.env.MONGODB_URL as string;
const port = process.env.PORT as string;
const mood = process.env.MOOD as string;
const salt = process.env.SALT as string;
const adminSignature = process.env.JWT_ADMIN_SIGNATURE as string;
const userSignature = process.env.JWT_USER_SIGNATURE as string;
const jwt_key = process.env.JWT_KEY as string;
const refreshAdminSignature = process.env.JWT_REFRESH_ADMIN_SIGNATURE as string;
const refreshUserSignature = process.env.JWT_REFRESH_USER_SIGNATURE as string;
const baseURl = process.env.BASE_URL as string;
const redisURL = process.env.REDIS_URL as string;
const appPassword = process.env.APP_PASSWORD as string;
const appGmail = process.env.APP_GMAIL as string;
const awsBucketName = process.env.AWS_BUCKET_NAME as string;
const awsRegion = process.env.AWS_REGION as string;
const awsAccessKey = process.env.AWS_ACCESS_KEY as string;
const awsSecretAccessKey = process.env.AWS_SECRET_ACCESS_KEY as string;

export const env = {
  port,
  mongoURL,
  mood,
  salt,
  adminSignature,
  userSignature,
  jwt_key,
  refreshAdminSignature,
  refreshUserSignature,
  baseURl,
  redisURL,
  appPassword,
  appGmail,
  awsBucketName,
  awsRegion,
  awsAccessKey,
  awsSecretAccessKey,
};
