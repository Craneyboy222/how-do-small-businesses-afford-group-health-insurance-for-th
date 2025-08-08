import { Pool } from 'pg';
import { InsurancePlan } from '../models/InsurancePlan';
import { BaseRepository } from './BaseRepository';

export class ProductRepository extends BaseRepository<InsurancePlan> {
  constructor(pool: Pool) {
    super(pool, 'InsurancePlans');
  }

  async findAll(): Promise<InsurancePlan[]> {
    try {
      const res = await this.pool.query('SELECT * FROM InsurancePlans');
      return res.rows;
    } catch (error) {
      console.error('Error retrieving insurance plans:', error);
      throw error;
    }
  }

  async create(plan: InsurancePlan): Promise<InsurancePlan> {
    try {
      const res = await this.pool.query(
        'INSERT INTO InsurancePlans (name, type, monthly_cost, coverage_details) VALUES ($1, $2, $3, $4) RETURNING *',
        [plan.name, plan.type, plan.monthly_cost, plan.coverage_details]
      );
      return res.rows[0];
    } catch (error) {
      console.error('Error creating insurance plan:', error);
      throw error;
    }
  }
}