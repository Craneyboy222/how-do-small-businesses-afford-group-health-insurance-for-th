import { exec } from 'child_process';

export class BackupService {
  private dbName: string;
  private backupPath: string;

  constructor(dbName: string, backupPath: string) {
    this.dbName = dbName;
    this.backupPath = backupPath;
  }

  backupDatabase() {
    exec(`pg_dump ${this.dbName} > ${this.backupPath}`, (error, stdout, stderr) => {
      if (error) {
        console.error('Backup error:', stderr);
        throw error;
      }
      console.log('Database backup completed:', stdout);
    });
  }
}
