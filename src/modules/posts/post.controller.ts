import { NextFunction, Request, Response, Router } from "express";
import { postService } from "./post.service";
import { SuccessResponse } from "../../common/exceptions/success.response";
import { uploadFile } from "../../common/utils/multer/cloud";
import { MulterEnum } from "../../common/enums/multer.enums";
import { auth } from "../../middleware/auth.middleware";

const router = Router();

router.post(
  "/",
  auth,
  uploadFile({ storageKey: MulterEnum.diskStorage }).array("attachments", 5),
  async (req: Request, res: Response, next: NextFunction) => {
    let data = await postService.createPost(req);
    SuccessResponse({ res, message: "Post created successfully", data });
  },
);
router.get(
  "/getPosts",
  auth,
  async (req: Request, res: Response, next: NextFunction) => {
    if (!req.userId) {
      throw new Error("User id is required");
    }
    let data = await postService.getPosts(req.userId, req.query);
    SuccessResponse({ res, message: "Posts fetched successfully", data });
  },
);

export default router;
