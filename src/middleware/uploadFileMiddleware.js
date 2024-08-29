import multer from "multer";
import { v4 as uuidv4 } from "uuid";
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";
import { apiError } from "../utils/apiErrorHandler.js";
import { MESSEGES } from "../constants/index.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const MIME_TYPE_MAP = {
  "application/pdf": "pdf",
  "application/msword": "doc",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
    "docx",
};

export const fileUpload = multer({
  limits: { fileSize: 100 * 1024 * 1024 },
  storage: multer.diskStorage({
    destination: (req, file, cb) => {
      console.log("Saving file to uploads/ directory");
      cb(null, path.join(__dirname, "../../uploads"))
    },
    filename: (req, file, cb) => {
      const ext = MIME_TYPE_MAP[file.mimetype];
      cb(null, uuidv4() + "." + ext);
    },
  }),
  fileFilter: (req, file, cb) => {
    const isValid = !!MIME_TYPE_MAP[file.mimetype];
    if (!isValid) {
      cb(apiError.badRequest(MESSEGES.INVALID_FILE_TYPE, "fileUpload"), false);
    } else {
      cb(null, true);
    }
  },
}).array("uploadDoc", 5);

export const handleFileUploadErrors = (err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === "LIMIT_FILE_SIZE") {
      return next(apiError.badRequest(MESSEGES.FILE_SIZE_LIMIT, "fileUpload"));
    } else if (err.code === "LIMIT_UNEXPECTED_FILE") {
      return next(apiError.badRequest(MESSEGES.FILE_SIZE_LIMIT, "fileUpload"));

      return next(
        apiError.badRequest(
          "You can upload only up to 5 files at a time",
          "fileUpload"
        )
      );
    }
    return next(apiError.internal(err.message, "fileUpload"));
  } else if (err) {
    return next(apiError.badRequest(err.message, "fileUpload"));
  }
  next();
};
