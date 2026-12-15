import { walkSchema, reviewSchema } from "./schemas.js";
import ExpressError from "./utils/ExpressError.js";
import Walk, { FoodItem } from "./models/walk.js";
import Review from "./models/review.js";
import type { RequestHandler } from "express";
import type { ValidationErrorItem } from "joi";

export const isLoggedIn: RequestHandler = (req, res, next) => {
  if (!req.isAuthenticated()) {
    req.session.returnTo = req.originalUrl;
    // req.isAthenticated() and req.user supplied from passport
    return res.status(401).json({
      message: 'You must be logged in',
      redirect: '/login'
    });
  };

  next();
};

export const validateWalk: RequestHandler = (req, res, next) => {
  const walk = req.body.walk;

  if (walk) {
    for (const section of ["pubrest", "cafe"] as const) {
      if (Array.isArray(walk[section]?.foodItems)) {
        walk[section].foodItems = walk[section].foodItems.filter(
          (item: FoodItem) =>
            Boolean(item.description?.trim()) ||
            (item.price !== undefined && item.price !== null && String(item.price).trim() !== "")
        ); // Filters out empty input boxes

        if (walk[section].foodItems.length === 0) {
          delete walk[section].foodItems;
        }
      }
    }
  }

  const { error, value } = walkSchema.validate(req.body, {
    convert: true
  });

  if (error) {
    const msg = error.details
      .map((el: ValidationErrorItem) => el.message)
      .join(',');

    throw new ExpressError(msg, 400);
  };

  req.body = value;

  next();
};

export const isAuthor: RequestHandler = async (req, res, next) => {
  const { id } = req.params;
  const walk = await Walk.findById(id);

  if (!walk) {
    return res.status(404).json({
      message: 'Cannot find a walk',
      redirect: `/walks/${id}`
    });
  };
  if (!walk.author.equals(req.user?._id)) {
    return res.status(403).json({
      message: 'You do not have permission to do that',
      redirect: `/walks/${id}`
    });
  };

  next();
};

export const isReviewAuthor: RequestHandler = async (req, res, next) => {
  const { id, reviewId } = req.params;
  if (typeof id !== "string" || typeof reviewId !== "string") {
    return res.status(400).json({ message: "Invalid route parameters" });
  }

  const review = await Review.findById(reviewId);
  if (!review) {
    return res.status(404).json({
      message: 'Cannot find that review',
      redirect: `/walks/${id}`
    });
  };

  const walk = await Walk.findById(id);

  if (!walk || !walk.reviews.some(
    review => review.equals(reviewId)
  )) {
    return res.status(404).json({
      message: 'Review not found on this walk',
      redirect: `/walks/${id}`
    });
  }

  if (!review.author.equals(req.user?._id)) {
    return res.status(400).json({
      message: 'You do not have permission to do that',
      redirect: `/walks/${id}`
    });
  };

  next();
};

export const validateReview: RequestHandler = (req, res, next) => {
  const { error, value } = reviewSchema.validate(req.body);

  if (error) {
    const msg = error.details
      .map((el: ValidationErrorItem) => el.message)
      .join(',');
    throw new ExpressError(msg, 400);
  }

  req.body = value;

  next();
};

const sanitize = (value: unknown): unknown => {
  if (Array.isArray(value)) {
    return value.map(sanitize);
  }

  if (value !== null && typeof value === "object") {
    return Object.fromEntries( // takes an array of key/value pairs and rebuilds an object
      Object.entries(value) // takes an object and returns it's properties as an array of key/value pairs
        .filter(([key])=> !key.startsWith("$") && !key.includes("."))
        .map(([key, val]) => [key, sanitize(val)])
    );
  }

  return value;
};

export const mongoSantize: RequestHandler = (req, res, next) => {
  if (req.body && typeof req.body === "object") {
    req.body = sanitize(req.body);
  }

  next();
};