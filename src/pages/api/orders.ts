import { NextApiRequest, NextApiResponse } from 'next';
import { pool } from '../../db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({ error: 'User ID is required' });
    }

    try {
      const client = await pool.connect();
      const result = await client.query('SELECT * FROM UserPlans WHERE user_id = $1', [userId]);
      client.release();

      res.status(200).json(result.rows);
    } catch (error) {
      console.error('Order retrieval error:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  } else if (req.method === 'POST') {
    const { userId, planId, startDate, endDate } = req.body;

    if (!userId || !planId || !startDate || !endDate) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    try {
      const client = await pool.connect();
      await client.query('INSERT INTO UserPlans (user_id, plan_id, start_date, end_date) VALUES ($1, $2, $3, $4)', [userId, planId, startDate, endDate]);
      client.release();

      res.status(201).json({ message: 'Plan assigned successfully' });
    } catch (error) {
      console.error('Order creation error:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
