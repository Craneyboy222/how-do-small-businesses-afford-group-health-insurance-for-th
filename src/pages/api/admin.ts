import { NextApiRequest, NextApiResponse } from 'next';
import { verifyAdmin } from '../../utils/auth';
import { pool } from '../../db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!verifyAdmin(req)) {
    return res.status(403).json({ error: 'Forbidden' });
  }

  if (req.method === 'GET') {
    try {
      const client = await pool.connect();
      const result = await client.query('SELECT * FROM UserPlans');
      client.release();

      res.status(200).json(result.rows);
    } catch (error) {
      console.error('Admin data retrieval error:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  } else {
    res.setHeader('Allow', ['GET']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
