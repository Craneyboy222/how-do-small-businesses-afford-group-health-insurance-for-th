import { NextApiRequest, NextApiResponse } from 'next';
import { pool } from '../../db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    try {
      const client = await pool.connect();
      const result = await client.query('SELECT * FROM InsurancePlans');
      client.release();

      res.status(200).json(result.rows);
    } catch (error) {
      console.error('Product retrieval error:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  } else if (req.method === 'POST') {
    const { name, type, monthly_cost, coverage_details } = req.body;

    if (!name || !type || !monthly_cost || !coverage_details) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    try {
      const client = await pool.connect();
      await client.query('INSERT INTO InsurancePlans (name, type, monthly_cost, coverage_details) VALUES ($1, $2, $3, $4)', [name, type, monthly_cost, coverage_details]);
      client.release();

      res.status(201).json({ message: 'Insurance plan added successfully' });
    } catch (error) {
      console.error('Product creation error:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
