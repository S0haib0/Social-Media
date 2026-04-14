import z from "zod";
import { loginSchema, signupSchema } from "./auth.validation";

// export interface LoginDTO {
//   email: string;
//   password: string;
// }
export type LoginDTO = z.infer<typeof loginSchema.body>;

// export interface SignupDTO extends LoginDTO {
//   name: string;
// }

export type SignupDTO = z.infer<typeof signupSchema.body>;
