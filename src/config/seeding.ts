import pool from './database';

const seedDatabase = async () => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query(`INSERT INTO Users (name, email, role, password_hash) VALUES ('Admin User', 'admin@example.com', 'admin', '$2b$10$eBz5J5.6vX9OeP/MsF0sAe');`);
    await client.query(`INSERT INTO InsurancePlans (name, type, monthly_cost, coverage_details) VALUES ('Basic PPO', 'PPO', 300.00, 'Basic coverage details');`);
    await client.query('COMMIT');
  } catch (e) {
    await client.query('ROLLBACK');
    throw e;
  } finally {
    client.release();
  }
};

seedDatabase().catch(err => console.error('Seeding error:', err));