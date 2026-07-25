import { Request } from "express";
import { IPost } from "../../common/interfaces/posts.interface";
import postModel from "../../database/models/post.model";
import { DatabaseRepostitory } from "../../database/repository/base.repository";
import { ObjectId, Types } from "mongoose";
import userModel from "../../database/models/user.model";
import { IUser } from "../../common/interfaces";
import {
  BadRequestException,
  NotFoundException,
} from "../../common/exceptions/application.exception";
import { S3Service } from "../../common/services/s3.service";
import { MulterEnum, RoleEnum, VisibilityEnum } from "../../common/enums";
import { ParsedQs } from "qs";
import { env } from "../../config/env.service";

export class PostService {
  private postRepository: DatabaseRepostitory<IPost>;
  private userRepository: DatabaseRepostitory<IUser>;
  private s3: S3Service;
  constructor() {
    this.postRepository = new DatabaseRepostitory<IPost>(postModel);
    this.userRepository = new DatabaseRepostitory<IUser>(userModel);
    this.s3 = new S3Service();
  }

  async createPost(req: Request) {
    if (!req.body && req.files?.length == 0) {
      throw new BadRequestException("Post data is required");
    }

    let {
      tags,
    }: {
      tags: string[] | undefined;
    } = req.body;
    req.body.userId = req.userId;
    tags = Array.from(new Set(tags));

    if (tags && tags.length) {
      let result = await Promise.all(
        tags.map((id) => {
          return this.userRepository.findById(id).select("");
        }),
      );
      if (result.length != tags.length) {
        throw new NotFoundException("not all ids are valid");
      }
      req.body.tags = tags;
    }
    if (req.files && req.files.length) {
      let { result } = await this.s3.uploadAssets({
        storageKey: MulterEnum.diskStorage,
        path: `post/${req.userId}`,
        files: req.files as Express.Multer.File[],
      });
      req.body.attachments = result;
    }
    
    
    return await this.postRepository.create(req.body);
  }
  async getPosts(userId: string, query: any) {
    let {
      page = 1,
      limit = 2,
      search,
    }: { page: any; limit: any; search: any } = query;
    page = Number(page);
    limit = Number(limit);
    if (page < 1 || limit < 1) {
      throw new BadRequestException("Page number and limit must be positive");
    }
    let skip = (page - 1) * limit;

    let user = await this.userRepository.findById(userId).select("friends");
    if (!user) {
      throw new NotFoundException("User not found");
    }
    let filter: any = search
      ? { content: { $regex: search, $options: "i" }, admin: true }
      : { admin: true };
    if (user && user.role !== RoleEnum.admin) {
      filter = {
        ...filter,
        admin: false,
        $or: [
          { visibility: VisibilityEnum.Public },
          {
            userId: {
              $in: [...[userId, ...(user?.friends as unknown as string[])]],
            },
            visibility: VisibilityEnum.Friends,
          },
          { tags: userId },
        ],
      };
    }

    let posts = await this.postRepository.find(filter).skip(skip).limit(limit);
    let pageCount = await postModel.countDocuments(filter);
    return {
      posts,
      count: posts.length,
      currentpage: page,
      pages: Math.ceil(pageCount / limit),
    };
  }
}

export const postService = new PostService();
