import express from "express";
import { createReview, deleteReview } from "../controllers/reviews.controller.js";
import catchAsync from "../utils/catchAsync.js";
import { isLoggedIn, isReviewAuthor, validateReview } from "../middleware.js";
import multer from "multer";
import { storage } from "../cloudinary/index.js";
const upload = multer({ storage });

const router = express.Router({ mergeParams: true});

router.post(
  '/',
  isLoggedIn,
  upload.none(),
  validateReview,
  catchAsync(createReview)
);

router.delete(
  '/:reviewId',
  isLoggedIn,
  isReviewAuthor,
  catchAsync(deleteReview)
);

export default router;