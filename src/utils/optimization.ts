import { Pool } from 'pg';

// Database connection pooling setup
const pool = new Pool({
  max: 20, // Maximum number of clients in the pool
  idleTimeoutMillis: 30000, // Close idle clients after 30 seconds
  connectionTimeoutMillis: 2000, // Return an error after 2 seconds if connection could not be established
});

export const queryDatabase = async (query, params) => {
  const client = await pool.connect();
  try {
    const result = await client.query(query, params);
    return result;
  } finally {
    client.release();
  }
};

// Function for API response caching
export const cacheApiResponse = (key, duration) => (req, res, next) => {
  const cachedResponse = await cacheGet(key);
  if (cachedResponse) {
    return res.json(JSON.parse(cachedResponse));
  }
  res.originalJson = res.json;
  res.json = (body) => {
    cacheSet(key, JSON.stringify(body), duration);
    res.originalJson(body);
  };
  next();
};