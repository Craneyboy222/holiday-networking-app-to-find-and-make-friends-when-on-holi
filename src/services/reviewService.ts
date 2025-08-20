import { Request, Response } from 'express';
import { Pool } from 'pg';
import { logger } from '../utils/logger';

const pool = new Pool();

export class ReviewService {
  async getReviews(req: Request, res: Response) {
    try {
      const result = await pool.query('SELECT * FROM Reviews');
      res.json(result.rows);
    } catch (error) {
      logger.error(`Error fetching reviews: ${error.message}`);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  async createReview(req: Request, res: Response) {
    const { reviewer_id, reviewee_id, rating, review_text } = req.body;
    try {
      const result = await pool.query(
        'INSERT INTO Reviews(reviewer_id, reviewee_id, rating, review_text) VALUES($1, $2, $3, $4) RETURNING *',
        [reviewer_id, reviewee_id, rating, review_text]
      );
      res.status(201).json(result.rows[0]);
    } catch (error) {
      logger.error(`Error creating review: ${error.message}`);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  // Additional methods for updateReview, deleteReview
}