import { Pool } from 'pg';

export class BaseRepository<T> {
  protected pool: Pool;
  protected tableName: string;

  constructor(pool: Pool, tableName: string) {
    this.pool = pool;
    this.tableName = tableName;
  }

  async findAll(): Promise<T[]> {
    try {
      const res = await this.pool.query(`SELECT * FROM ${this.tableName}`);
      return res.rows;
    } catch (error) {
      console.error(`Error retrieving all records from ${this.tableName}:`, error);
      throw error;
    }
  }

  async findById(id: number): Promise<T | null> {
    try {
      const res = await this.pool.query(`SELECT * FROM ${this.tableName} WHERE id = $1`, [id]);
      return res.rows[0] || null;
    } catch (error) {
      console.error(`Error retrieving record from ${this.tableName} by ID:`, error);
      throw error;
    }
  }

  async deleteById(id: number): Promise<void> {
    try {
      await this.pool.query(`DELETE FROM ${this.tableName} WHERE id = $1`, [id]);
    } catch (error) {
      console.error(`Error deleting record from ${this.tableName} by ID:`, error);
      throw error;
    }
  }
}