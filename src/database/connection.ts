import mongoose from "mongoose";
import { env } from "../config/env.service";
import de from "zod/v4/locales/de.js";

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