import { Pool } from 'pg';
import { User } from '../models/User';
import { BaseRepository } from './BaseRepository';

export class UserRepository extends BaseRepository<User> {
  constructor(pool: Pool) {
    super(pool, 'Users');
  }

  async findByEmail(email: string): Promise<User | null> {
    try {
      const res = await this.pool.query('SELECT * FROM Users WHERE email = $1', [email]);
      return res.rows[0] || null;
    } catch (error) {
      console.error('Error finding user by email:', error);
      throw error;
    }
  }

  async create(user: User): Promise<User> {
    try {
      const res = await this.pool.query(
        'INSERT INTO Users (name, email, role, password_hash) VALUES ($1, $2, $3, $4) RETURNING *',
        [user.name, user.email, user.role, user.password_hash]
      );
      return res.rows[0];
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  }
}