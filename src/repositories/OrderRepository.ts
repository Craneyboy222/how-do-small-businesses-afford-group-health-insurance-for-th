import { Pool } from 'pg';
import { UserPlan } from '../models/UserPlan';
import { BaseRepository } from './BaseRepository';

export class OrderRepository extends BaseRepository<UserPlan> {
  constructor(pool: Pool) {
    super(pool, 'UserPlans');
  }

  async findByUserId(userId: number): Promise<UserPlan[]> {
    try {
      const res = await this.pool.query('SELECT * FROM UserPlans WHERE user_id = $1', [userId]);
      return res.rows;
    } catch (error) {
      console.error('Error retrieving user plans:', error);
      throw error;
    }
  }

  async create(userPlan: UserPlan): Promise<UserPlan> {
    try {
      const res = await this.pool.query(
        'INSERT INTO UserPlans (user_id, plan_id, start_date, end_date) VALUES ($1, $2, $3, $4) RETURNING *',
        [userPlan.user_id, userPlan.plan_id, userPlan.start_date, userPlan.end_date]
      );
      return res.rows[0];
    } catch (error) {
      console.error('Error creating user plan:', error);
      throw error;
    }
  }
}