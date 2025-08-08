import { Pool } from 'pg';
import { DatabaseError } from '../lib/errors';

export class DatabaseService {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async query(text: string, params?: any[]): Promise<any> {
    const client = await this.pool.connect();
    try {
      const res = await client.query(text, params);
      return res.rows;
    } catch (err) {
      throw new DatabaseError('Database query error', err);
    } finally {
      client.release();
    }
  }
}
