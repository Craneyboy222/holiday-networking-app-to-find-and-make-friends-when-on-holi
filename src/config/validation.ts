import { body, param } from 'express-validator';

export const userValidationRules = [
  body('username').isString().isLength({ min: 3, max: 255 }),
  body('email').isEmail(),
  body('password').isString().isLength({ min: 8 })
];

export const idParamValidation = [
  param('id').isInt()
];

export const reviewValidationRules = [
  body('rating').isInt({ min: 1, max: 5 }),
  body('review_text').isString().optional()
];