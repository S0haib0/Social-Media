import { Request, Response, Router } from "express";
import { SuccessResponse } from "../../common/exceptions/success.response";
import { userService } from "./user.service";
import { auth } from "../../middleware/auth.middleware";
import { uploadFile } from "../../common/utils/multer/cloud";
import { MulterEnum } from "../../common/enums/multer.enums";

const router: Router = Router();

router.get("/get-user-profile", auth, async (req: Request, res: Response) => {
  let data = await userService.getUserProfile(req.userId as string);
  SuccessResponse({
    res,
    message: "User profile fetched successfully",
    status: 200,
    data,
  });
});

router.patch(
  "/update-profile",
  auth,
  uploadFile({ storageKey: MulterEnum.diskStorage }).single("file"),
  async (req: Request, res: Response) => {
    console.log(req.file);

    let data = await userService.updateProfile(
      req.userId as string,
      req.file as Express.Multer.File,
    );
    SuccessResponse({
      res,
      message: "User profile fetched successfully",
      status: 200,
      data,
    });
  },
);
router.patch(
  "/update-cover-pic",
  auth,
  uploadFile({ storageKey: MulterEnum.diskStorage }).array("files"),
  async (req: Request, res: Response) => {
    console.log(req.file);

    let data = await userService.updateCoverPic(
      req.userId as string,
      req.files as Express.Multer.File[],
    );
    SuccessResponse({
      res,
      message: "User cover picture updated successfully",
      status: 200,
      data,
    });
  },
);

export default router;
