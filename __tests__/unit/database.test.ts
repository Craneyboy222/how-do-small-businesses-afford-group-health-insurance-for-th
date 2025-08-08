import { pool } from '../src/db';
import { UserService } from '../src/services/UserService';

describe('Database Unit Tests', () => {
  beforeAll(async () => {
    await pool.query('BEGIN');
  });

  afterAll(async () => {
    await pool.query('ROLLBACK');
    pool.end();
  });

  test('should create a new user', async () => {
    const user = await UserService.createUser({
      name: 'John Doe',
      email: 'john.doe@example.com',
      role: 'employee',
      password: 'securepassword'
    });
    expect(user).toHaveProperty('id');
    expect(user.email).toBe('john.doe@example.com');
  });

  test('should retrieve all users', async () => {
    const users = await UserService.getAllUsers();
    expect(users.length).toBeGreaterThan(0);
  });
});