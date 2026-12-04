// import { v2 as cloudinary } from "cloudinary";
// import { CloudinaryStorage } from "multer-storage-cloudinary";
// import multer from "multer";
// import { createRequire } from "node:module";

import * as cloudinarySDK from "cloudinary";
import multer from "multer";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const CloudinaryStorage = require("multer-storage-cloudinary");
const cloudinary = cloudinarySDK.v2;


cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_KEY_SECRET
});

const storage = new CloudinaryStorage({
  cloudinary: cloudinarySDK,
  params: {
    folder: "PeakyBlogger",
    allowed_formats: ["jpeg", "jpg", "png", "webp"]
  }
});

export const upload = multer({ storage });
export { cloudinary, storage };