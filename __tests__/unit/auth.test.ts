import { authenticateUser, registerUser } from '../services/authService';
import { mockUser, mockNewUser } from '../test-utils/mocks';

describe('Authentication Service', () => {
  it('should authenticate a user with valid credentials', async () => {
    const user = await authenticateUser(mockUser.email, 'correct-password');
    expect(user).toBeTruthy();
    expect(user.email).toBe(mockUser.email);
  });

  it('should not authenticate a user with invalid credentials', async () => {
    await expect(authenticateUser(mockUser.email, 'wrong-password')).rejects.toThrow('Invalid credentials');
  });

  it('should register a new user', async () => {
    const newUser = await registerUser(mockNewUser);
    expect(newUser).toBeTruthy();
    expect(newUser.email).toBe(mockNewUser.email);
  });

  it('should not register a user with an existing email', async () => {
    await expect(registerUser(mockUser)).rejects.toThrow('Email already in use');
  });
});