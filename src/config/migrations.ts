import { Pool } from 'pg';
import path from 'path';
import { migrate } from 'node-pg-migrate';
import pool from './database';

const runMigrations = async () => {
  await migrate({
    databaseUrl: {
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT, 10),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME
    },
    migrationsTable: 'pgmigrations',
    dir: path.join(__dirname, 'migrations'),
    direction: 'up',
    log: console.log
  });
};

runMigrations().catch(err => console.error('Migration error:', err));