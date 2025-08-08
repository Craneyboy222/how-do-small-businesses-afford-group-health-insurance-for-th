import { Pool } from 'pg';
// Assuming a 'Reviews' table for this example
import { Review } from '../models/Review';
import { BaseRepository } from './BaseRepository';

export class ReviewRepository extends BaseRepository<Review> {
  constructor(pool: Pool) {
    super(pool, 'Reviews');
  }

  async findByUserId(userId: number): Promise<Review[]> {
    try {
      const res = await this.pool.query('SELECT * FROM Reviews WHERE user_id = $1', [userId]);
      return res.rows;
    } catch (error) {
      console.error('Error retrieving reviews:', error);
      throw error;
    }
  }

  async create(review: Review): Promise<Review> {
    try {
      const res = await this.pool.query(
        'INSERT INTO Reviews (user_id, content, rating) VALUES ($1, $2, $3) RETURNING *',
        [review.user_id, review.content, review.rating]
      );
      return res.rows[0];
    } catch (error) {
      console.error('Error creating review:', error);
      throw error;
    }
  }
}