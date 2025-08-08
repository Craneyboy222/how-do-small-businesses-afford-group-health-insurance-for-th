import { DatabaseService } from './DatabaseService';

export class SeedingService {
  private dbService: DatabaseService;

  constructor(dbService: DatabaseService) {
    this.dbService = dbService;
  }

  async seedDatabase() {
    try {
      await this.dbService.query('INSERT INTO Users (name, email, role, password_hash) VALUES ($1, $2, $3, $4)', ['Admin', 'admin@example.com', 'admin', 'hashed_password']);
      // More seed data can be inserted here.
    } catch (err) {
      console.error('Seeding error:', err);
      throw err;
    }
  }
}
