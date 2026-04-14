import { Router } from "express";
import type { Request, Response } from "express";
import authService from "./auth.service";
import { SuccessResponse } from "../../common/exceptions/success.response";
import { loginSchema, signupSchema } from "./auth.validation";
import { validation } from "../../middleware/validation.middleware";

const router: Router = Router();

router.post(
  "/signup",
  validation(signupSchema),
  async (req: Request, res: Response) => {
    let userData = await authService.signup(req.body);
    SuccessResponse({
      res,
      message: "Signup successful",
      status: 201,
      data: userData,
    });
  },
);

router.post(
  "/login",
  validation(loginSchema),
  (req: Request, res: Response) => {
    let userData = authService.login(req.body);
    console.log(userData);
    SuccessResponse({
      res,
      message: "Login successful",
      status: 201,
      data: userData,
    });
  },
);

export default router;
