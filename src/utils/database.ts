import { Pool } from 'pg';
import { logError } from './logger';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

export const query = async (text: string, params: any[] = []): Promise<any> => {
  const client = await pool.connect();
  try {
    const res = await client.query(text, params);
    return res;
  } catch (error) {
    logError('Database query error', error);
    throw error;
  } finally {
    client.release();
  }
};

export const transaction = async (queries: { text: string, params: any[] }[]): Promise<any> => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    for (const query of queries) {
      await client.query(query.text, query.params);
    }
    await client.query('COMMIT');
  } catch (error) {
    await client.query('ROLLBACK');
    logError('Transaction error', error);
    throw error;
  } finally {
    client.release();
  }
};

export default pool;