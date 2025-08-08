import { Pool } from 'pg';
import { logError, logInfo } from './logging';

const pool = new Pool({
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

pool.on('error', (err) => {
  logError('Unexpected error on idle client', err);
});

logInfo('Connection pool created');

export default pool;