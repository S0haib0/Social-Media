import * as admin from "firebase-admin";
import { readFileSync } from "fs";
import { resolve } from "path";
import userModel from "../../../src/database/models/user.model";
import { Types } from "mongoose";
import { NotFoundException } from "../../../src/common/exceptions/application.exception";

let serviceAccount = readFileSync(
  resolve("social-39c08-firebase-adminsdk-fbsvc-6c7171190a.json"),
);
let newserviceAccount = JSON.parse(serviceAccount.toString());
admin.initializeApp({ credential: admin.cert(newserviceAccount) });

export let sendNotificationFirebase = async (userId: string, data: {}) => {
  // let user = await userModel.findById(new Types.ObjectId(userId));
  // if (!user) {
  //   throw new NotFoundException("User not found");
  // }
  // if (user.tokens && user.tokens.length > 0) {
  //   for (const token of user.tokens) {
  //     const message = {
  //       token,
  //       data: {
  //         title: "yello",
  //         body: "yello ahmed",
  //       },
  //     };

  //     await (admin as any).messaging().send({ token, data });
  //   }
  // }
};
