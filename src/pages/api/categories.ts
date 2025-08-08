import { NextApiRequest, NextApiResponse } from 'next';
import { pool } from '../../db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    const { userId, documentType, filePath } = req.body;

    if (!userId || !documentType || !filePath) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    try {
      const client = await pool.connect();
      await client.query('INSERT INTO Documents (user_id, document_type, file_path) VALUES ($1, $2, $3)', [userId, documentType, filePath]);
      client.release();

      res.status(201).json({ message: 'Document uploaded successfully' });
    } catch (error) {
      console.error('Document upload error:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  } else {
    res.setHeader('Allow', ['POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
