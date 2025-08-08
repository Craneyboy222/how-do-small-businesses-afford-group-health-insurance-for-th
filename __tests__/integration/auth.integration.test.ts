import request from 'supertest';
import app from '../app';
import { mockUser } from '../test-utils/mocks';

describe('Auth Integration', () => {
  it('should login a user', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: mockUser.email, password: 'correct-password' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('token');
  });

  it('should not login with invalid credentials', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: mockUser.email, password: 'wrong-password' });
    expect(res.statusCode).toEqual(401);
  });
});