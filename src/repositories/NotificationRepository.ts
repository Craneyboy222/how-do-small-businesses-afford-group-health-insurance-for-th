import { Pool } from 'pg';
// Assuming a 'Notifications' table for this example
import { Notification } from '../models/Notification';
import { BaseRepository } from './BaseRepository';

export class NotificationRepository extends BaseRepository<Notification> {
  constructor(pool: Pool) {
    super(pool, 'Notifications');
  }

  async findByUserId(userId: number): Promise<Notification[]> {
    try {
      const res = await this.pool.query('SELECT * FROM Notifications WHERE user_id = $1', [userId]);
      return res.rows;
    } catch (error) {
      console.error('Error retrieving notifications:', error);
      throw error;
    }
  }

  async create(notification: Notification): Promise<Notification> {
    try {
      const res = await this.pool.query(
        'INSERT INTO Notifications (user_id, message, timestamp) VALUES ($1, $2, $3) RETURNING *',
        [notification.user_id, notification.message, notification.timestamp]
      );
      return res.rows[0];
    } catch (error) {
      console.error('Error creating notification:', error);
      throw error;
    }
  }
}