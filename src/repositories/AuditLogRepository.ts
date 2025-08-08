import { Pool } from 'pg';
// Assuming an 'AuditLogs' table for this example
import { AuditLog } from '../models/AuditLog';
import { BaseRepository } from './BaseRepository';

export class AuditLogRepository extends BaseRepository<AuditLog> {
  constructor(pool: Pool) {
    super(pool, 'AuditLogs');
  }

  async create(log: AuditLog): Promise<AuditLog> {
    try {
      const res = await this.pool.query(
        'INSERT INTO AuditLogs (action, user_id, timestamp, details) VALUES ($1, $2, $3, $4) RETURNING *',
        [log.action, log.user_id, log.timestamp, log.details]
      );
      return res.rows[0];
    } catch (error) {
      console.error('Error creating audit log:', error);
      throw error;
    }
  }
}