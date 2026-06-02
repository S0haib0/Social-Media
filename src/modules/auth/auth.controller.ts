import { Router } from "express";
import type { Request, Response } from "express";
import authService from "./auth.service";
import { SuccessResponse } from "../../common/exceptions/success.response";
import { loginSchema, signupSchema } from "./auth.validation";
import { validation } from "../../middleware/validation.middleware";
import { auth } from "../../middleware/auth.middleware";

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
  async(req: Request, res: Response) => {
    let userData = await authService.login(req.body);
    
    SuccessResponse({
      res,
      message: "Login successful",
      status: 201,
      data: userData,
    });
  },
);

router.put("/verify-email", async (req: Request, res: Response) => {
  const data = await authService.verifyEmail(req.body);
  SuccessResponse({
    res,
    message: "Email verified successfully",
    status: 200,
    data,
  });
});

router.post("/signup/gmail", auth, async (req: Request, res: Response) => {
  const data = await authService.signupMail(req.body);
  SuccessResponse({
    res,
    message: "Signup successful",
    status: 201,
    data,
  });
});

export default router;
