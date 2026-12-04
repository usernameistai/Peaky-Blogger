import "express";
import "multer";
// import mongoose from "mongoose";
import type { IUserDocument } from "../models/user.ts";

declare global {
  namespace Express {
    // interface User { _id: mongoose.Types.ObjectId; }
    interface User extends IUserDocument {}
  }
};

declare global {
  namespace Express {
    interface Request {
      files?: Express.Multer.File[];
    }
  }
};

export {};