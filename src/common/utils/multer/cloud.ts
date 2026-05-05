import multer from "multer";
import { tmpdir } from "os";
import { MulterEnum } from "../../enums/multer.enums";

export const uploadFile = ({
  storageKey = MulterEnum.memoryStorage,
}: {
  storageKey?: MulterEnum;
}) => {
  const storage =
    storageKey == MulterEnum.memoryStorage
      ? multer.memoryStorage()
      : multer.diskStorage({
          destination(req, file, cb) {
            cb(null, tmpdir());
          },
          filename(req, file, cb) {
            const uniqueSuffix =
              Date.now() +
              "-" +
              Math.round(Math.random() * 1e9) +
              "-" +
              file.originalname;
            cb(null, `${file.fieldname}-${uniqueSuffix}`);
          },
        });
  return multer({ storage });
};
