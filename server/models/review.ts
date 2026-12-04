import mongoose, { Schema } from "mongoose";

export interface IReview {
  body: string;
  rating: number;
  author: mongoose.Types.ObjectId;
}

const ReviewSchema = new Schema({
  body: String,
  rating: Number,
  author: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  }
});

const Review = mongoose.model<IReview>('Review', ReviewSchema);
export default Review;