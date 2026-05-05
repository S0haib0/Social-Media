import {
  CompleteMultipartUploadCommandOutput,
  ObjectCannedACL,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { env } from "../../config/env.service";
import { MulterEnum } from "../enums/multer.enums";
import { createReadStream } from "fs";
import { Upload } from "@aws-sdk/lib-storage";
export class S3Service {
  private client: S3Client;
  constructor() {
    this.client = new S3Client({
      region: env.awsRegion,
      credentials: {
        accessKeyId: env.awsAccessKey,
        secretAccessKey: env.awsSecretAccessKey,
      },
    });
  }
  async uploadAsset({
    storageKey = MulterEnum.diskStorage,
    Bucket = env.awsBucketName,
    path = "general",
    file,
    ACL = ObjectCannedACL.private,
    contentType,
  }: {
    storageKey?: MulterEnum;
    Bucket?: string;
    path?: string;
    file: Express.Multer.File;
    ACL?: ObjectCannedACL;
    contentType?: string;
  }) {
    const key = `socialMedia/${path}/${Math.round(Math.random() * 1e9)}-${file.originalname}`;
    const result = await this.client.send(
      new PutObjectCommand({
        Bucket,
        Key: key,
        ACL,
        Body:
          storageKey == MulterEnum.memoryStorage
            ? file.buffer
            : createReadStream(file.path),
        ContentType: contentType || file.mimetype,
      }),
    );
    return key;
  }
  async uploadBigAsset({
    storageKey = MulterEnum.diskStorage,
    Bucket = env.awsBucketName,
    path = "general",
    file,
    ACL = ObjectCannedACL.private,
    contentType,
    partSize = 5,
  }: {
    storageKey?: MulterEnum;
    Bucket?: string;
    path?: string;
    file: Express.Multer.File;
    ACL?: ObjectCannedACL;
    contentType?: string;
    partSize?: number;
  }) {
    const key = `socialMedia/${path}/${Math.round(Math.random() * 1e9)}-${file.originalname}`;
    const result = await new Upload({
      client: this.client,
      params: {
        Bucket,
        Key: key,
        ACL,
        Body:
          storageKey == MulterEnum.memoryStorage
            ? file.buffer
            : createReadStream(file.path),
        ContentType: contentType || file.mimetype,
      },
      partSize: partSize * 1024 * 1024,
    });
    await result.done();
  }
}

export const s3Service = new S3Service();
