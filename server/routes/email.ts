import express from "express";
import dotenv from "dotenv";
import catchAsync from "../utils/catchAsync.js";
import { sendEmail } from "../controllers/email.controller.js";
import { isLoggedIn } from "../middleware.js";

const router = express.Router();
dotenv.config();

router.post('/send-email',isLoggedIn, catchAsync(sendEmail));

export default router;