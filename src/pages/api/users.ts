import { NextApiRequest, NextApiResponse } from 'next';
import bcrypt from 'bcrypt';
import { pool } from '../../db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    try {
      const client = await pool.connect();
      const result = await client.query('SELECT id, name, email, role FROM Users');
      client.release();

      res.status(200).json(result.rows);
    } catch (error) {
      console.error('User retrieval error:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  } else if (req.method === 'POST') {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password || !role) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    try {
      const passwordHash = await bcrypt.hash(password, 10);
      const client = await pool.connect();
      await client.query('INSERT INTO Users (name, email, role, password_hash) VALUES ($1, $2, $3, $4)', [name, email, role, passwordHash]);
      client.release();

      res.status(201).json({ message: 'User created successfully' });
    } catch (error) {
      console.error('User creation error:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
