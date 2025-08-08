import { DatabaseService } from './DatabaseService';
import { migrations } from '../lib/migrations';

export class MigrationService {
  private dbService: DatabaseService;

  constructor(dbService: DatabaseService) {
    this.dbService = dbService;
  }

  async runMigrations() {
    try {
      for (const migration of migrations) {
        await this.dbService.query(migration);
      }
    } catch (err) {
      console.error('Migration error:', err);
      throw err;
    }
  }
}
