import { Pool } from 'pg';
import { Document } from '../models/Document';
import { BaseRepository } from './BaseRepository';

export class CategoryRepository extends BaseRepository<Document> {
  constructor(pool: Pool) {
    super(pool, 'Documents');
  }

  async findByUserId(userId: number): Promise<Document[]> {
    try {
      const res = await this.pool.query('SELECT * FROM Documents WHERE user_id = $1', [userId]);
      return res.rows;
    } catch (error) {
      console.error('Error retrieving documents:', error);
      throw error;
    }
  }

  async create(document: Document): Promise<Document> {
    try {
      const res = await this.pool.query(
        'INSERT INTO Documents (user_id, document_type, file_path) VALUES ($1, $2, $3) RETURNING *',
        [document.user_id, document.document_type, document.file_path]
      );
      return res.rows[0];
    } catch (error) {
      console.error('Error creating document:', error);
      throw error;
    }
  }
}