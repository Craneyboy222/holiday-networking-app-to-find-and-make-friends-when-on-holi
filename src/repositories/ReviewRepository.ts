import { Pool } from 'pg';
import { Review } from '../models/Review';

export class ReviewRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async createReview(review: Review): Promise<Review> {
    const query = 'INSERT INTO Reviews (reviewer_id, reviewee_id, rating, review_text) VALUES ($1, $2, $3, $4) RETURNING *';
    const values = [review.reviewerId, review.revieweeId, review.rating, review.reviewText];
    const { rows } = await this.pool.query(query, values);
    return rows[0];
  }

  async getReviewsByUserId(userId: number): Promise<Review[]> {
    const query = 'SELECT * FROM Reviews WHERE reviewee_id = $1';
    const { rows } = await this.pool.query(query, [userId]);
    return rows;
  }
}