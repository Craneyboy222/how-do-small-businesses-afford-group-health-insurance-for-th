import { getUserById, updateUser } from '../services/userService';
import { mockUser } from '../test-utils/mocks';

describe('User Service', () => {
  it('should retrieve a user by ID', async () => {
    const user = await getUserById(mockUser.id);
    expect(user).toBeTruthy();
    expect(user.id).toBe(mockUser.id);
  });

  it('should update a user\'s information', async () => {
    const updatedUser = await updateUser(mockUser.id, { name: 'New Name' });
    expect(updatedUser.name).toBe('New Name');
  });
});