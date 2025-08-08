import { query } from './database';

export const seedDatabase = async (): Promise<void> => {
  try {
    await query(`INSERT INTO Users (name, email, role, password_hash) VALUES
      ('Alice Employee', 'alice@example.com', 'employee', 'hashedpassword1'),
      ('Bob Admin', 'bob@example.com', 'admin', 'hashedpassword2')
      ON CONFLICT (email) DO NOTHING;
    `);
    await query(`INSERT INTO InsurancePlans (name, type, monthly_cost, coverage_details) VALUES
      ('Standard PPO', 'PPO', 500.00, 'Coverage includes ...'),
      ('Basic HDHP', 'HDHP', 300.00, 'Coverage includes ...')
      ON CONFLICT (name) DO NOTHING;
    `);
  } catch (error) {
    console.error('Seeding error', error);
    throw error;
  }
};

seedDatabase().then(() => console.log('Seeding completed successfully')).catch(error => console.error('Seeding error', error));