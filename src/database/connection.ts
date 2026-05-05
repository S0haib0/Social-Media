import mongoose from "mongoose";
import { env } from "../config/env.service";

const DBConnection = () => {
  mongoose
    .connect(env.mongoURL)
    .then(() => {
      console.log("Database connected successfully");
    })
    .catch((err) => {
      console.log(err);
    });
};


export default DBConnection;