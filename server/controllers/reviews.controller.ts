import Walk from "../models/walk.js";
import Review from "../models/review.js";
import { Request, Response } from "express";
import { Types } from "mongoose";

type AuthUser = {
  _id: Types.ObjectId;
};

type AuthenticatedRequest = Request & {
  user?: AuthUser;
};

export const createReview = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const walk = await Walk.findById(id);

    if (!walk) {
      return res.status(404).json({ message: "Walk not found" });
    };
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    };
    // console.log("Validated review body:", req.body);
    const review = new Review(req.body.review);
    // console.log("Review:", review);
    review.author = req.user._id;
    walk.reviews.push(review._id);

    await review.save();
    await walk.save();

    return res.status(201).json({ 
      message: "Review created successfully",
      redirect: `/walks/${walk._id}`
    });
  } catch (err) {
    if (err instanceof Error) {
      console.error("Detailed backend error", err.message);
      return res.status(500).json({ message: err.message });
    }
    console.error("Unknown backend error", err);
    return res.status(500).json({ message: "An unexpected error occurred" });
  }
};

export const deleteReview = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id, reviewId } = req.params;

    const walk = await Walk.findById(id);
    if (!walk) {
      return res.status(404).json({ message: "Walk not found" });
    };
    
    const review = await Review.findById(reviewId);
    if (!review) {
      return res.status(404).json({ message: "Walk not found" });
    };

    await Walk.findByIdAndUpdate(
      id,
      { $pull: { reviews: reviewId } }
    );
    await Review.findByIdAndDelete(reviewId);

    return res.status(200).json({ 
      message: "Review deleted successfully",
      redirect: `/walks/${id}`
    });
  } catch (err) {
    if (err instanceof Error) {
      console.error("Detailed backend error", err.message);
      return res.status(500).json({ message: err.message });
    }
    console.error("Unknown backend error", err);
    return res.status(500).json({ message: "An unexpected error occurred" });
  }
};