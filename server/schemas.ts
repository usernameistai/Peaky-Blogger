import BaseJoi from 'joi';
import type { Extension } from 'joi';
import sanitizeHtml from 'sanitize-html';

const extension: Extension = {
  type: "string",
  base: BaseJoi.string(),
  messages: {
    'string.escapeHTML': '{{#label}} must not include HTML!'
  },
  rules: {
    escapeHTML: {
      validate(value, helpers) {
        const clean = sanitizeHtml(value, {
          allowedTags: [],
          allowedAttributes: {},
        });

        if (clean !== value) {
          return helpers.error("string.escapeHTML", { value });
        }

        return clean;
      },
    },
  },
};

const Joi = BaseJoi.extend(extension);

export const walkSchema = Joi.object({
  walk: Joi.object({
    title: Joi.string().required().escapeHTML(),
    price: Joi.number().required().min(0),
    // image: Joi.string().required(),
    location: Joi.string().required().escapeHTML(),
    description: Joi.string().required().escapeHTML(),
    pubrest: Joi.object({
      title: Joi.string().allow("").escapeHTML(),
      foodItems: Joi.array().items(
        Joi.object({ 
          description: Joi.string().allow("").required().escapeHTML(), 
          price: Joi.number().required().min(0)
        })
      ).optional()
    }).optional(),
    cafe: Joi.object({ 
        title: Joi.string().allow("").escapeHTML(),
        foodItems: Joi.array().items(
          Joi.object({ 
            description: Joi.string().allow("").required().escapeHTML(), 
            price: Joi.number().required().min(0)
          })
        ).optional()
    }).optional(),
    picnicspot: Joi.string().allow("").escapeHTML().optional()
  }).required(),
  deleteImages: Joi.array()
});

export const reviewSchema = Joi.object({
  review: Joi.object({
    rating: Joi.number().required().min(1).max(5),
    body: Joi.string().required().escapeHTML()
  }).required(),
});