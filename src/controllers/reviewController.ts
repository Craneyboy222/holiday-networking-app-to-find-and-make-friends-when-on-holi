import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { Review } from '../models/review';
import { logger } from '../utils/logger';

class ReviewController {
  public async getReviews(req: Request, res: Response): Promise<Response> {
    try {
      const reviews = await Review.findAll({ where: { reviewee_id: req.params.userId } });
      return res.json(reviews);
    } catch (error) {
      logger.error('Error retrieving reviews', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  public async createReview(req: Request, res: Response): Promise<Response> {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const newReview = await Review.create(req.body);
      return res.status(201).json(newReview);
    } catch (error) {
      logger.error('Error creating review', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }
}

export const reviewController = new ReviewController();