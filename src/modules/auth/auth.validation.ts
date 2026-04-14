import z from "zod";
export const signupSchema = {
  body: z
    .strictObject({
      userName: z
        .string()
        .min(3, { error: "min length is 3" })
        .max(50, { error: "max length is 50" }),
      email: z.email({ error: "Invalid email" }),
      password: z
        .string()
        .min(6, { error: "min length is 6" })
        .max(50, { error: "max length is 50" }),
      confirmPassword: z
        .string()
        .min(6, { error: "min length is 6" })
        .max(50, { error: "max length is 50" }),
      phone: z.string().min(6).max(20),
    })
    .refine(
      (data) => {
        return data.password == data.confirmPassword;
      },
      { error: "Password does not match" },
    ),
};
export const loginSchema = {
  body: z.strictObject({
    email: z.email({ error: "Invalid email" }),
    password: z
      .string()
      .min(6, { error: "min length is 6" })
      .max(50, { error: "max length is 50" }),
  }),
};
