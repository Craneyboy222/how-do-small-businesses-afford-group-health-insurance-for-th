import { exec } from 'child_process';
import { logError } from './logger';

export const backupDatabase = async (): Promise<void> => {
  const fileName = `backup-${new Date().toISOString()}.sql`;
  const command = `pg_dump ${process.env.DATABASE_URL} > ${fileName}`;

  exec(command, (error, stdout, stderr) => {
    if (error) {
      logError('Backup error', error);
      throw error;
    }
    console.log('Backup completed successfully', stdout);
  });
};